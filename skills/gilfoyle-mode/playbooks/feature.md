# Feature

**You own the design.**

1. Read the code the feature touches, and the plan in `research/plan/` if one exists.
2. Name the data shape before any logic ([Model the domain](../principles/model-the-domain.md), [Foundational thinking](../principles/foundational-thinking.md)). Where data enters, follow [Parse at the boundary](../principles/parse-at-the-boundary.md).
3. If the work spans several steps, write the plan per the global instructions first. For more than one PR, use [Multi-phase plan](multi-phase-plan.md).
4. Decide what runs first and what can run in parallel. Steps that share files run in order. Steps with separate files or layers can go to separate subagents. One owner is the default.
5. Build in small units. Each unit ends in a passing check and its own commit. Subtract dead code before you add ([Subtract before you add](../principles/subtract-before-you-add.md)).
6. Prove it on the real surface: run the app, the CLI, or the request, and capture what you saw. Tests follow **testing-guidelines**.
7. When the change is risky or wide, run **blast-radius** before you hand it back.

**Reply:** what you built, the data shape, what you chose and why, the evidence, and open decisions. Use a table when you compare alternatives.
