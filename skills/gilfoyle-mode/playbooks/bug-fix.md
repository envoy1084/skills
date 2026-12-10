# Bug fix

**You own the fix.** Every line you ship traces to evidence from a run. A change that "might help" is a hypothesis, not a fix, and it does not ship. When evidence refutes a hypothesis, revert what it motivated.

1. Reproduce the bug yourself, on the surface where it happens. Use the project's verify skill if it has one. If it will not reproduce, build the trigger, tighten the conditions, or add logging until it does. Ask the user only for access you cannot get.
2. Narrow the cause. List the candidate causes, then rule them out one split at a time, each with evidence from a run. Run **why** for the regression history. Follow [Fix root causes](../principles/fix-root-causes.md). After two failed fixes, follow [Attack the premise](../principles/attack-the-premise.md).
3. Write the failing check before the fix. Use **tdd** when the test path is cheap, and **testing-guidelines** for whether the test stays.
4. Make the smallest fix the evidence supports.
5. Prove it on the same surface. The original repro now passes. "Inconclusive" or a different surface is not a pass. Say so.
6. Commit the failing check before the fix, so history shows both.

**Reply:** what was broken, the root cause, the fix, and how you proved it. Paste the failing and the passing output.
