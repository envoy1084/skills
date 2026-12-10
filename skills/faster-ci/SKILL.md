---
name: faster-ci
description: "Make a repository's CI faster without making it check less: measure where each run spends its time, remove waiting first, then fix setup, caches, slow tests, sharding, and PR test selection, proving each change with before and after numbers from real runs. Use for /faster-ci, \"CI is slow\", or \"speed up CI\"."
disable-model-invocation: true
---

# Faster CI

Make CI faster without making it check less. Measure first, fix the cheapest cause first, and ship every change with before and after numbers from real runs.

## Rules

Put these in the first PR, before any change:

- Main and the merge queue run the full suite. A faster PR run never replaces it.
- Never hide a failure to gain speed. No retries, no longer timeouts, no skipped or quarantined tests, no `continue-on-error`.
- Never check less. A check can move to another job, or into a hook as well. It cannot disappear.
- Every input that can change a cached result is part of its key: the lockfile, the tool and runtime versions, the config files, and any environment variable that changes output.
- Pull requests restore caches and never save them. Only main saves, so a fork cannot poison the next build.

## 1. Measure

Run the timing script against recent successful runs. It needs Node 22.18 or later and an authenticated `gh`.

```sh
node <skill dir>/scripts/ci-timings.ts --workflow ci.yml --runs 150 --branch main
```

It prints the wall time of a run at p50 and p95, and for each job the wait for a runner, setup, work, and total, plus how often that job finished last, and the ten slowest work steps. Add `--repo owner/name` for another repository and `--json` for the raw numbers. Keep the output as the baseline.

Answer from the numbers, not from the YAML:

- Which job finishes last most often? That job is the critical path.
- Is the critical path long because of waiting, setup, or work?
- If every job started at once, how long would a run take? That is the slowest job's own setup plus work.
- Which jobs spend more than 15 seconds on setup?

Run **benchmark-checklist** on any number you will report or act on.

Use the repository's budget when it has one. Otherwise aim for a run median under 1 minute and p95 under 2 minutes, a runner wait under 5 seconds, setup under 15 seconds per job, format and lint under 10 seconds, and each test shard under 30 seconds.

## 2. Fix, cheapest first

Each fix is its own PR. Stop when the budget holds.

1. **Waiting.** Delete each `needs:` whose job does not use the other job's output. Start services such as databases during the install, not after it. Cancel superseded PR runs with `concurrency`. Put checks that take a few seconds each into one job, so they share one setup.
2. **Setup.** Cache the package manager's store, keyed on the lockfile (`actions/setup-node` with `cache: pnpm`). Install with the frozen lockfile. Skip dependency install scripts a job does not need. A job installs only what it runs.
3. **Incremental caches.** Cache `.tsbuildinfo`, the test runner's cache, and linter caches. Key each on its inputs plus the commit (`<tool>-<os>-<hash of inputs>-${{ github.sha }}`), with the same key minus the commit as `restore-keys`. Use `actions/cache/restore` on pull requests and `actions/cache` on main. Run once cold and once warm, and confirm both give the same result.
4. **Slow tests.** Profile before you parallelize. Get per-file durations (`vitest run --reporter=json`) and split any file over about 30 seconds along feature lines. Profile the slowest files. Look for setup rebuilt per test, a database reset per test where one statement would do, telemetry or a pool that keeps the process alive at exit, and sleeps. Fix the cause. Faster tests can expose tests that only passed because the old run was slow. Fix those, or remove them with **prune-tests**.
5. **Sharding.** Shard by measured time, not by file count. Fill shards longest file first, each onto the lightest shard, using durations recorded on main and refreshed on every full run. Split the slowest file before you add a shard. Every shard pays its own setup, so a shard must save more than that.
6. **Changed tests on pull requests.** Run only the tests the change reaches: `vitest run --changed "$(git merge-base HEAD origin/main)"`, with enough history to find the merge base. Run everything when an input outside the import graph changes: the lockfile, configs, test setup, patches, and generated code. Keep that list in the workflow, beside the command. Main and the merge queue still run everything.
7. **Faster tools.** Last. Run the old and the new tool side by side on the same commit. List what the new one misses or reports differently before you switch. A swap that breaks tests is not a speed-up.
8. **Runner cost.** A macOS minute costs about ten Linux minutes, and Windows about two. Move every job that does not need macOS or Windows to Linux.

## 3. Prove each change

- Compare the PR's runs with the baseline using the script. Use at least 5 runs per side and report the median and the spread.
- For a cache change, report a cold run and a warm run.
- In the PR body, state the numbers and confirm the rules: nothing checks less and nothing hides a failure.

## 4. Keep it fast

CI slows down quietly. Encode the budget instead of a reminder.

- Add a scheduled workflow that measures the recent runs and fails, or opens an issue, when p50 or p95 crosses the budget. Put the check in the repository's own tooling. In an Effect workspace from **scaffold-workspace**, that is a command of the `scripts/` CLI.
- Run format, lint, and type checks in a pre-push hook too, so CI rarely fails on them.

**Reply:** the baseline, each change with its before and after numbers, where the budget stands, and what you left alone and why.
