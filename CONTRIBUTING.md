# Contributing

This is a personal skills repository. Issues and small fixes are welcome. New skills are added by
the owner.

## Setup

Requires Node.js 26 (`.node-version`) and pnpm 12 (`packageManager` in `package.json`).

```sh
pnpm install
```

The install sets up the Git hooks and patches TypeScript with the Effect language service.

## Changing a skill

- Own skills live in `skills/<name>/SKILL.md`, in the [Agent Skills](https://agentskills.io) format.
  Add a row to the README when you add one.
- External skills live in `vendor/` and are generated. Never edit them. To add, remove or move one,
  change `vendor/vendor.json` (one commit per collection) and run `pnpm sync`.
- Run a changed skill once on a throwaway project before you commit it.
- Check that the skill still lists: `npx skills add "$PWD" --list`. After changing
  `.claude-plugin/`, run `claude plugin validate ./`.

## Changing the tooling

`scripts/` is one Effect CLI (`node scripts/bin.ts <command>`). Follow [AGENTS.md](AGENTS.md):
commands stay thin, logic lives in exported functions, and tests in `scripts/test/` use
`@effect/vitest` with real temporary folders.

## Checks

```sh
pnpm check
```

It runs everything CI runs: format, lint, type check, import cycles, tests, and `sync --check`. The
Git hooks format and lint staged files, check the commit message, and run lint, type check and tests
before a push.

## Commits

[Conventional Commits](https://www.conventionalcommits.org), with the skill or area as the scope:
`feat(gilfoyle-mode): add a perf playbook`, `chore: vendor more pstack skills`. Pull requests are
squash-merged, so the PR title follows the same format.

## License

Contributions are licensed under the [MIT License](LICENSE). Vendored skills keep their own
licenses, next to them in `vendor/<collection>/`.
