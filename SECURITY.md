# Security policy

Skills are instructions that coding agents follow with your permissions. Treat a harmful skill like
harmful code.

## Report a problem

Use [GitHub private vulnerability reporting](https://github.com/envoy1084/skills/security/advisories/new).
Do not open a public issue with exploit details.

In scope:

- A skill or script that leaks secrets, runs untrusted code, or tells an agent to take a destructive
  or outward-facing action without asking.
- A vendored skill that changed upstream into something harmful. Vendored skills are pinned to a
  commit, so name the collection and the commit.
- The tooling in `scripts/` or the CI workflows.

Include the skill, the commit, what an agent did or could be led to do, and how to reproduce it.
Redact tokens and personal data.

A problem only in an upstream skill also belongs with that project. Its repository is listed in
`vendor/vendor.json`.

## Fixes

Fixes land on `main`. There are no releases or backports. Reinstall with
`npx skills add envoy1084/skills` to pick them up.
