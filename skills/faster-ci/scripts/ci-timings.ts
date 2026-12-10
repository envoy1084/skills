#!/usr/bin/env node
// Where a GitHub Actions workflow spends its time, from its recent runs.
// Usage: node ci-timings.ts [--repo owner/name] [--workflow ci.yml] [--runs 150] [--branch main] [--json]
// Needs Node 22.18+ (runs TypeScript directly) and an authenticated `gh`.
import { execFile } from "node:child_process"
import { promisify } from "node:util"
import { parseArgs } from "node:util"

const exec = promisify(execFile)

interface Step {
  readonly name: string
  readonly started_at: string | null
  readonly completed_at: string | null
}
interface Job {
  readonly name: string
  readonly created_at: string
  readonly started_at: string | null
  readonly completed_at: string | null
  readonly conclusion: string | null
  readonly steps?: ReadonlyArray<Step>
}
interface Run {
  readonly id: number
  readonly created_at: string
  readonly updated_at: string
  readonly run_started_at: string
}

const { values } = parseArgs({
  options: {
    repo: { type: "string" },
    workflow: { type: "string", default: "ci.yml" },
    runs: { type: "string", default: "150" },
    branch: { type: "string" },
    json: { type: "boolean", default: false }
  }
})

const gh = async (path: string): Promise<unknown> => {
  const { stdout } = await exec("gh", ["api", path], { maxBuffer: 64 * 1024 * 1024 })
  return JSON.parse(stdout)
}

const repo = values.repo ??
  (await exec("gh", ["repo", "view", "--json", "nameWithOwner", "--jq", ".nameWithOwner"])).stdout.trim()
const wanted = Number(values.runs)

const runs: Array<Run> = []
for (let page = 1; runs.length < wanted; page++) {
  const branch = values.branch === undefined ? "" : `&branch=${encodeURIComponent(values.branch)}`
  const body = await gh(
    `repos/${repo}/actions/workflows/${values.workflow}/runs?status=success&per_page=100&page=${page}${branch}`
  ) as { workflow_runs: ReadonlyArray<Run> }
  if (body.workflow_runs.length === 0) break
  runs.push(...body.workflow_runs)
}
runs.length = Math.min(runs.length, wanted)
if (runs.length === 0) {
  console.error(`No successful runs of ${values.workflow} in ${repo}.`)
  process.exit(1)
}

const pool = async <A, B>(items: ReadonlyArray<A>, size: number, f: (a: A) => Promise<B>) => {
  const out: Array<B> = new Array(items.length)
  let next = 0
  const worker = async () => {
    while (next < items.length) {
      const i = next++
      out[i] = await f(items[i]!)
    }
  }
  await Promise.all(Array.from({ length: size }, worker))
  return out
}

const jobsPerRun = await pool(runs, 8, async (run) =>
  ((await gh(`repos/${repo}/actions/runs/${run.id}/jobs?per_page=100`)) as { jobs: ReadonlyArray<Job> }).jobs)

const seconds = (from: string | null, to: string | null) =>
  from === null || to === null ? 0 : Math.max(0, (Date.parse(to) - Date.parse(from)) / 1000)

// Setup is everything before the job's own work: runner start, checkout, toolchain, install, caches.
const isSetup = (name: string) =>
  /^(set up job|run actions\/checkout|checkout|run actions\/setup-|run pnpm\/action-setup|run \.\/\.github\/actions\/setup|setup|install|run actions\/cache|restore|cache)/i
    .test(name) || /\b(pnpm install|npm ci|npm install|yarn install|bun install)\b/i.test(name)
const isTeardown = (name: string) => /^(post |complete job)/i.test(name)

interface Sample {
  wait: number
  setup: number
  work: number
  total: number
}
const byJob = new Map<string, Array<Sample>>()
const bySteps = new Map<string, Array<number>>()
const critical = new Map<string, number>()
const wall: Array<number> = []

for (const [i, jobs] of jobsPerRun.entries()) {
  const run = runs[i]!
  wall.push(seconds(run.run_started_at, run.updated_at))
  let slowest: { name: string; end: number } | undefined
  for (const job of jobs) {
    if (job.started_at === null || job.completed_at === null || job.conclusion === "skipped") continue
    const name = job.name.replace(/\s*\(.*\)$/, (m) => (/\d/.test(m) ? m : ""))
    let setup = 0
    let work = 0
    for (const step of job.steps ?? []) {
      const s = seconds(step.started_at, step.completed_at)
      if (isTeardown(step.name)) continue
      if (isSetup(step.name)) setup += s
      else {
        work += s
        const key = `${name} › ${step.name}`
        bySteps.set(key, [...(bySteps.get(key) ?? []), s])
      }
    }
    const sample = {
      wait: seconds(job.created_at, job.started_at),
      setup,
      work,
      total: seconds(job.created_at, job.completed_at)
    }
    byJob.set(name, [...(byJob.get(name) ?? []), sample])
    const end = Date.parse(job.completed_at)
    if (slowest === undefined || end > slowest.end) slowest = { name, end }
  }
  if (slowest !== undefined) critical.set(slowest.name, (critical.get(slowest.name) ?? 0) + 1)
}

const quantile = (xs: ReadonlyArray<number>, q: number) => {
  if (xs.length === 0) return 0
  const sorted = [...xs].sort((a, b) => a - b)
  return sorted[Math.min(sorted.length - 1, Math.floor(q * sorted.length))]!
}
const fmt = (s: number) => (s >= 60 ? `${Math.floor(s / 60)}m${String(Math.round(s % 60)).padStart(2, "0")}s` : `${Math.round(s)}s`)

const jobs = [...byJob.entries()].map(([name, samples]) => ({
  name,
  runs: samples.length,
  wait: { p50: quantile(samples.map((s) => s.wait), 0.5), p95: quantile(samples.map((s) => s.wait), 0.95) },
  setup: { p50: quantile(samples.map((s) => s.setup), 0.5), p95: quantile(samples.map((s) => s.setup), 0.95) },
  work: { p50: quantile(samples.map((s) => s.work), 0.5), p95: quantile(samples.map((s) => s.work), 0.95) },
  total: { p50: quantile(samples.map((s) => s.total), 0.5), p95: quantile(samples.map((s) => s.total), 0.95) },
  lastInRun: critical.get(name) ?? 0
})).sort((a, b) => b.total.p50 - a.total.p50)

const steps = [...bySteps.entries()]
  .map(([name, xs]) => ({ name, p50: quantile(xs, 0.5), p95: quantile(xs, 0.95) }))
  .sort((a, b) => b.p50 - a.p50)
  .slice(0, 10)

const report = {
  repo,
  workflow: values.workflow,
  runs: runs.length,
  from: runs.at(-1)!.created_at,
  to: runs[0]!.created_at,
  wall: { p50: quantile(wall, 0.5), p95: quantile(wall, 0.95) },
  jobs,
  slowestSteps: steps
}

if (values.json) {
  console.log(JSON.stringify(report, null, 2))
} else {
  console.log(`${repo} ${values.workflow}: ${report.runs} successful runs, ${report.from} to ${report.to}`)
  console.log(`Run wall time: p50 ${fmt(report.wall.p50)}, p95 ${fmt(report.wall.p95)}\n`)
  const rows = [
    ["job", "wait p50/p95", "setup p50/p95", "work p50/p95", "total p50/p95", "last to finish"],
    ...jobs.map((j) => [
      j.name,
      `${fmt(j.wait.p50)} / ${fmt(j.wait.p95)}`,
      `${fmt(j.setup.p50)} / ${fmt(j.setup.p95)}`,
      `${fmt(j.work.p50)} / ${fmt(j.work.p95)}`,
      `${fmt(j.total.p50)} / ${fmt(j.total.p95)}`,
      `${Math.round((100 * j.lastInRun) / report.runs)}% of runs`
    ])
  ]
  const widths = rows[0]!.map((_, c) => Math.max(...rows.map((r) => r[c]!.length)))
  for (const r of rows) console.log(r.map((cell, c) => cell.padEnd(widths[c]!)).join("  "))
  console.log("\nSlowest work steps (p50 / p95):")
  for (const s of steps) console.log(`  ${fmt(s.p50).padStart(6)} / ${fmt(s.p95).padEnd(6)}  ${s.name}`)
  console.log("\nTotal counts from job creation, so it includes the wait for a runner and for `needs:` jobs.")
}
