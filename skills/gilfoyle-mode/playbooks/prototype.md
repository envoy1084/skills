# Prototype

**You own the decision, not the code.** The prototype is throwaway. The real build follows [Feature](feature.md).

Here speed beats polish. Code quality does not matter. The rigor is in picking the right design cheaply.

1. Name the decision the prototype makes: which layout, which interaction, which approach, or which behavior or timing. No decision means no prototype.
2. Build in a scratch folder outside production source, such as `research/scratchpad/`. For a visual decision, plain HTML, CSS, and JS. For a behavior or timing question, the smallest script that answers it. No framework, no tests, no abstractions.
3. When you compare options, put them behind one switcher, each labelled. Propose a variant the user did not ask for when it might win.
4. Observe the result: screenshot each variant, log the timing, or print the output. The observation is the test.
5. Present the options, the evidence, the tradeoffs, and your recommendation.

**Reply:** the variants, the evidence, the tradeoffs, your pick, and the scratch path. Say plainly that the prototype is throwaway.
