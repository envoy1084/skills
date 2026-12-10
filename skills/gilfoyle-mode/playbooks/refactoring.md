# Refactoring

**You own the contract. The structure changes. The behavior does not.** If the cleanup reveals a bug or a missing feature, split it out and ship the structural change first.

1. Pin the behavior first. Find the tests that cover the code. If none do, write a characterization test or an equivalence script before anything moves. A type check or lint is not a pin.
2. Name the structure the code is missing ([Model the domain](../principles/model-the-domain.md)). The reshape must delete branches or invalid states, not add indirection.
3. Delete first: dead code, one-caller wrappers, redundant validators, stale references ([Subtract before you add](../principles/subtract-before-you-add.md)).
4. Move in small steps that each keep the pin green. When you change an internal API, migrate every caller and delete the old API in the same change. No shims and no parallel old and new paths. Check every rename against the files, including strings and docs.
5. Prove the behavior is unchanged on the real artifact, not by "it compiles". For larger moves, diff old and new output with a script.
6. Keep the change only if the code is easier to read afterwards. If it is not, revert it.
7. Commit in order: the subtraction, then the reshape, then follow-up cleanup.

**Reply:** what structure changed, the pin you held, the equivalence proof, and what you reverted. No new behavior.
