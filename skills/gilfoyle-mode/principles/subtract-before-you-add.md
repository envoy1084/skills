# Subtract before you add

Remove complexity first, then build on the simpler base. Default to subtraction.

- Delete dead code, redundant validators, one-caller wrappers, and stale references before you add the new thing.
- Make the smallest change that solves the problem. Fewer lines beat elegant boilerplate.
- Make each decision once. Put it behind one source of truth and pass the result down.
- Design for observed use, not speculative edge cases. Add no guard, option, or parser the requirement does not ask for.
- When a reference adds nothing new, delete it. Do not leave a stub.

The test: is the code you touched simpler after your change? If it only grew, look again.
