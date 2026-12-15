# skills

My personal agent skills. Each one is a folder in [`skills/`](skills) with a
`SKILL.md` that follows the [Agent Skills](https://agentskills.io) format, so
they work in Claude Code, Codex, and other agents that support skills.

## Skills

| Skill                         | Say                            | What it does                                                                                                                                                                                                                                                       |
| ----------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `effect-conventions`          | (automatic)                    | Writes, documents and tests Effect v4 code the way the Effect source does: modules, data types, `dual` APIs, services, errors, TSDoc with doctests, tests, manifests and tooling, checked against a clone of Effect-TS/effect.                                     |
| `package-development`         | "add a package"                | Adds or publishes a workspace package with full npm metadata, source-first exports and a `tsc -b` build.                                                                                                                                                           |
| `dependencies`                | (automatic)                    | Pins exact latest versions, keeps the pnpm catalog for shared deps, ranges for libraries.                                                                                                                                                                          |
| `changesets`                  | (automatic)                    | Writes changesets and picks the version bump for published packages.                                                                                                                                                                                               |
| `scaffold-workspace`          | "scaffold a new project"       | Creates a pnpm + TS 7 + Effect v4 workspace laid out like the Effect repository (dprint, oxlint with Effect's rules, `tsc -b`, jsdocs, codegen, doctest, tstyche), with hardened GitHub workflows and, for npm packages, verified provenance releases.             |
| `testing-guidelines`          | (automatic)                    | Adds a test only when it guards behavior no other test guards, and writes it from the requirement so it fails when that behavior breaks and passes when only the internals change.                                                                                 |
| `prune-tests`                 | `/prune-tests`                 | Deletes tests that guard no behavior, rewrites tests pinned to implementation, and reports a ledger of every change.                                                                                                                                               |
| `gilfoyle-mode`               | `/gilfoyle-mode`               | My working style, shaped like pstack's `poteto-mode`: triggers that route to the other skills, 13 principles, 7 playbooks (investigation, bug fix, feature, refactoring, prototype, multi-phase plan, opening a PR), and a `worker.md` every subagent reads first. |
| `create-verification-skill`   | `/create-verification-skill`   | Generates a project skill (`.claude/skills/verify-<app>/`) that launches the real app, drives it like a user and captures proof. Adapted from pstack.                                                                                                              |
| `maintain-verification-skill` | `/maintain-verification-skill` | Keeps that skill and its feature map true to the app, with one commit of proven corrections. Adapted from pstack.                                                                                                                                                  |
| `reflect`                     | `/reflect`                     | Turns lessons from a conversation into edits on own skills, `gilfoyle-mode`, global instructions or checks. Never edits `vendor/`.                                                                                                                                 |
| `faster-ci`                   | `/faster-ci`                   | Makes CI faster without checking less: a timing script finds where runs spend time, then waiting, setup, caches, slow tests, sharding and PR test selection are fixed cheapest first, each with before and after numbers.                                          |

## Film production

Start with `film-production` for a new project or pick a specialist for a single change.
The workflow covers live action, narrative, software, physical products and animation.
The optional timing script needs Python 3. The media check also needs FFmpeg and FFprobe.

| Skill                                                        | Use it to                                                                       |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------- |
| [`film-production`](skills/film-production/SKILL.md)         | Start a film from a brief, ask for missing brand assets and coordinate reviews. |
| [`film-direction`](skills/film-direction/SKILL.md)           | Choose a concept, study references and write the timed treatment.               |
| [`blender-character`](skills/blender-character/SKILL.md)     | Build reusable 3D characters, props, materials and product variants.            |
| [`blender-performance`](skills/blender-performance/SKILL.md) | Rig and animate gestures, physical contact and mechanisms.                      |
| [`blender-studio`](skills/blender-studio/SKILL.md)           | Light the set and integrate dimensional type and UI.                            |
| [`cinematic-camera`](skills/cinematic-camera/SKILL.md)       | Plan lens movement, focus, transitions and continuity.                          |
| [`film-edit`](skills/film-edit/SKILL.md)                     | Cut footage, match color, composite, caption and lock picture.                  |
| [`film-score`](skills/film-score/SKILL.md)                   | Write a theme, arrange instruments and time music to picture.                   |
| [`film-sound-design`](skills/film-sound-design/SKILL.md)     | Edit dialogue, ambience and effects, then mix and check stems.                  |
| [`render-delivery`](skills/render-delivery/SKILL.md)         | Benchmark, render, patch, encode and check the final movie.                     |

## External skills

Skills from other repositories, copied unchanged into [`vendor/`](vendor) at a pinned commit, each
with its upstream license and a `SOURCE.md` saying where it came from. They install together with
the skills above.

| Source                                                                        | Skills                                                                                                                                                                                                                                     | For                                                                                                                                                                                                                                                                                                                                    |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [t3dotgg/tstack](https://github.com/t3dotgg/tstack)                           | `file-pr`, `babysit-pr`, `leaving-pr-comments`                                                                                                                                                                                             | Filing PRs, driving them through CI and review                                                                                                                                                                                                                                                                                         |
| [emilkowalski/skills](https://github.com/emilkowalski/skills)                 | `animation-performance`, `animation-vocabulary`, `apple-design`, `ask-sonner`, `choreograph`, `find-animation-opportunities`, `gestures`, `improve-animations`, `learn-taste`, `pick-ui-library`, `remove-animations`, `review-animations` | Specialised motion: choreography, gestures, performance, reviews                                                                                                                                                                                                                                                                       |
| [jakubkrehel/skills](https://github.com/jakubkrehel/skills)                   | `better-accessibility`, `better-colors`, `better-interface`, `better-layout`, `better-motion`, `better-typography`, `better-ui`, `better-writing`, `break`, `build-design`, `explain-interface`, `interface-review`, `variant`             | Interface quality                                                                                                                                                                                                                                                                                                                      |
| [vercel-labs/skills](https://github.com/vercel-labs/skills)                   | `find-skills`                                                                                                                                                                                                                              | Finding more skills                                                                                                                                                                                                                                                                                                                    |
| [cursor/plugins](https://github.com/cursor/plugins/tree/main/pstack) (pstack) | `benchmark-checklist`, `blast-radius`, `bro`, `correct`, `create-formal-verification-skill`, `maintain-formal-verification-skill`, `reframe`, `statechart`, `tdd`, `technical-writing`, `unslop`, `why`                                    | Proving changes safe, turning repeated mistakes into checks, regression-first fixes, benchmarks, formal verification with statecharts, design rationale, expert vocabulary, technical writing. Run them by name (`/blast-radius`); they do not trigger on their own. pstack's principles live inside `gilfoyle-mode` as edited copies. |

Where two collections cover the same job, one is kept: `break` over `break-ui`, `variant` over
`prototype`, `better-motion` over `animate`, and `better-interface`, `interface-review` and
`better-ui` over `emil-design-eng` and `ask-emil`. jakubkrehel's skills hand work to each other, so
that collection stays whole.

## Install

```bash
npx skills add envoy1084/skills
```

The `skills` CLI asks which skills, where (globally or this project) and for which agents. To take
everything without questions: `npx skills add envoy1084/skills --skill '*' -g -y -a claude-code -a codex`
(name your agents; without `-a`, a machine with no agent folders gets all 79 agents).

### Claude Code plugins

```bash
/plugin marketplace add envoy1084/skills
/plugin install envoy-skills@envoy-skills
/plugin install tstack-pr@envoy-skills
/plugin install emil-design-engineering@envoy-skills
/plugin install interfaces@envoy-skills
/plugin install find-skills@envoy-skills
/plugin install pstack@envoy-skills
```

Each collection is its own plugin. Third-party marketplaces do not auto-update; run
`claude plugin marketplace update envoy-skills` after this repository changes.

### Requirements

- An authenticated [GitHub CLI](https://cli.github.com) (`gh`) for the PR skills.
- `python3` for `babysit-pr`'s `pr-wait` script.

## Developing

The repository is a pnpm workspace laid out like the Effect repository (TypeScript 7, Effect v4,
dprint, oxlint, Vitest, lefthook). Its tooling is one Effect CLI in [`scripts/`](scripts):

```bash
pnpm install
pnpm sync           # copy the skills listed in vendor/vendor.json into vendor/, update the marketplace
pnpm sync --check   # fail if vendor/ differs from the pinned commits
pnpm report         # compare skills installed on this machine with this repository
pnpm check          # format, lint, typecheck, cycles, tests and sync --check
```

[`AGENTS.md`](AGENTS.md) and [`CONTRIBUTING.md`](CONTRIBUTING.md) have the details.

To bring in skills you installed globally, ask an agent in this repository to "sync skills": the
repository-only `sync-skills` skill (`.agents/skills`) reads `pnpm report`, edits
`vendor/vendor.json` and runs `pnpm sync`. Never edit `vendor/` by hand.

To use your own skills while editing them, symlink them into your agent's skills folder:

```bash
for skill in skills/*/; do
  ln -sfn "$PWD/$skill" ~/.claude/skills/"$(basename "$skill")"   # Claude Code
  ln -sfn "$PWD/$skill" ~/.agents/skills/"$(basename "$skill")"   # Codex and others
done
```

## Make them yours

These are starting points. Put personal settings in your `CLAUDE.md` or
`AGENTS.md` rather than in the skills, so you can update the skills without
losing them.

## License

[MIT](LICENSE)
