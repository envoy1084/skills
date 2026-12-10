# Multi-phase plan

**You own the plan, not the code.** The plan is a checklist someone can run box by box, and the user can audit from the evidence. Do not implement.

1. If the change is one or two files with an obvious approach, skip the plan. Say so and stop.
2. Settle open questions with [Prototype](prototype.md) before you write. Ask the user only about product or preference calls that no run can settle.
3. Write the plan in `research/plan/`, in the format the global instructions give. Open with what changes, the PRs in landing order, and which PRs depend on which.
4. Give each PR one change with its own evidence: the files it touches, what it builds, the result you can see, and how to verify it. Tests alone are not verification. Each PR names a live check on the real surface, with a concrete scenario and what counts as a pass.
5. Hand back the plan path and stop. Implementation starts when the user says go.

**Reply:** the plan path, the PRs and their dependencies, and what stays unproven.
