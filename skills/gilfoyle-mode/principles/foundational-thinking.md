# Foundational thinking

Get the data shape right before you write logic. Define the core types early, trace every access pattern, and pick structures that fit the common paths. Remove repetition in the structure, not in every line.

Before two actors share state, ask what happens if one changes it while the other reads it. If the answer is not "nothing", give each its own copy.

Put first what helps every later step: shared types, tests, and CI. Remove dead code before that. Keep commits small and single-purpose.
