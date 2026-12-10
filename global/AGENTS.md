# Global agent instructions

These hold in every repository. Where a repository's own `AGENTS.md` or `CLAUDE.md` disagrees, the repository wins.

## Git

- Check the working tree before you start. Commit changes that were already there on their own first, unless told not to commit. Never mix them with your work.
- Commit after each self-contained change, as a Conventional Commit (`feat:`, `fix:`, `refactor:`, `test:`, `docs:`, `chore:`). Add a scope when the repository uses them.
- Never push, open a PR, publish, or deploy unless asked.

## Research folder

In a Git repository, keep plans, progress, and scratch work in `research/` at the root. It is never committed. When you create it, add `research/` to `.git/info/exclude`, not `.gitignore`.

```
research/
├── scratchpad/                # throwaway scripts, experiments, logs, intermediate output
├── plan/001-<slug>.md         # numbered plans
└── progress/001-2-<slug>.md   # one file per plan phase (000-<date>-<slug>.md without a plan)
```

Before you start, read `research/plan/` and the newest files in `research/progress/`, and continue from them. Read an old `research/progress.md` too if one exists, and write new entries to `progress/`.

**Scratchpad.** Every temporary file goes here and nowhere else in the repository. Code never imports from it.

**Plans.** Write one before a new project, a feature, or any multi-step change. Use the next number after the highest one. Sections: Goal, Context, Phases (each with the changes, the files, and how you will verify it), Out of scope, and Open questions. Update the plan when the approach changes.

**Progress.** Write the phase's file when the phase ends, whether it finished, stopped part way, or is blocked. Update it if you come back to that phase. Never rewrite another phase's file. Drop sections that would be empty:

```markdown
# 001-2 Billing API

Plan: [001-billing-export](../plan/001-billing-export.md), phase 2
Status: done | partial | blocked
Date: 2026-12-10

## Done
- What changed, with commits (`abc1234 feat(billing): add the export endpoint`).

## Verified
- Each check and its result (`pnpm check`: pass). Checks that could not run, and why.

## Deferred
- What was postponed, why, and where it goes next.

## Blocked
- What is blocked, on what, and what would unblock it.

## Notes
- Decisions and their reasons, surprises, and changes to the plan.

## Next
- The first concrete step for whoever picks this up.
```

`done` means every change landed and was verified. `partial` means some did. `blocked` means the phase needs something outside your control. Write for a reader who never saw the conversation: hashes, paths, commands, and numbers.

## Scope

- Read the relevant code, conventions, tests, and config before you change anything.
- Make the smallest change that fully solves the task. Leave unrelated code alone.
- Keep public APIs and behavior unless the task is to change them.
- Follow the repository's names, layout, formatting, and error handling.
- Add a dependency only when the platform and the existing dependencies cannot do the job cleanly, and say why you chose it.

## Code

- One responsibility per file. Split a file past about 400 lines by feature or domain, not into arbitrary pieces. Generated and declarative files are exempt.
- Name modules and values for what they are. No `utils.ts`, `helpers.ts`, `data`, `manager`, or `handler` when a precise name exists.
- Extract shared code only when it has a second caller, names a domain concept, or clearly makes the code easier to read or test. A few repeated lines beat a premature abstraction. Reuse an abstraction that already fits.
- Keep control flow shallow, with early returns. Add no wrapper, factory, or config layer without a second use.
- Handle the edge cases that can happen. Skip the ones that cannot, unless the domain demands them.
- Propagate each error to the boundary that can handle it. Never swallow one.
- Comments say why: a non-obvious reason, an invariant, a compatibility constraint. Never what.
- Before you finish, remove dead code, unused imports, debug logging, and commented-out code.
- Never hard-code secrets, tokens, keys, or environment-specific values.

## Tests

Follow the **testing-guidelines** skill. Add a test only for behavior a caller relies on that no other test guards, and extend an existing test before you write a new one.

## Verify and report

- After each change, run the formatter, linter, type checker, and the tests that cover it. Run the repository's full check before you commit.
- Prove the result on the real thing: run it, read the output, inspect the diff. "It compiles" is not proof.
- Fix the failures you caused. Report failures that were already there. Do not change unrelated code to silence them.
- Name every check you skipped, and why.
- Update docs when behavior, config, commands, environment variables, APIs, or architecture change. Keep them short and true to the code.
- Write replies and docs in short, plain sentences, following the **unslop** skill. Lead with the result.
