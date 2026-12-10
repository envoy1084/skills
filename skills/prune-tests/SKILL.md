---
name: prune-tests
description: "Remove tests that guard no behavior and rewrite tests pinned to implementation. Use for /prune-tests, \"clean up the tests\", or \"we have too many tests\"."
argument-hint: "[optional path]"
disable-model-invocation: true
---

# Prune tests

Delete every test that guards no behavior. A test is anchored when it fails if the behavior it claims breaks, and passes when only the internals change. Keep anchored tests. Rewrite or delete the rest.

The evidence is the test, the code it names, its git history, and at most one deliberate break of that code. Do not run a mutation campaign or write new suites here.

## 1. Set up

- Work on a new branch from a clean tree.
- The scope is the path given, or the whole suite. With no path and more than about 30 test files, propose a scope and ask.
- Run the suite in scope. If anything fails or flakes, stop and report it. A broken test and a pruned test look the same.
- Record the test count and the run time.

## 2. Let tools go first

Run the repo's test lint rules before you judge anything: tests with no assertion, skipped or focused tests, conditionals in tests, and large snapshots. List test files the runner never collects. Delete what these find without further review.

## 3. Classify every test

Delete a test that depends on:

**The past.** It asserts that removed code stays gone, that a module left its old path, or that a finished migration ran. Bringing the code back would be a decision, not a regression.

**Nothing.** No plausible change to the code can make it fail. It tests the browser, the framework, or the type system. It mocks the unit under test and asserts the mock. It only checks that a value is defined or that a call does not throw. Its bounds are wide enough for any bug to pass.

**The implementation.** It changes when the code changes, even when the behavior did not. Its expected value repeats the code's logic. It asserts private state, call order, or which helper ran. It is a large snapshot that gets updated wholesale.

**A copy.** Another test fails on every bug this one catches. Keep the one closest to what a caller sees.

Keep these even when they look like a category above:

- A regression test for a bug that was really fixed. Rewrite it if it is pinned to implementation.
- A test that a removed path stays removed, when the removal fixed a security or privacy hole.
- Separate cases of one function. Empty, boundary, error, and large inputs are different behaviors.
- A contract test that other code or another team relies on.

Rewrite a test that is pinned to implementation but is the only guard of behavior callers rely on. Assert through the public interface, with a literal expected value.

## 4. Break it once when unsure

Use one deliberate break for a close call: a test that may be the only guard, a test that a fix commit added, or a copy whose partner you doubt.

- If a fix commit added the test, put that bug back first. `git log --diff-filter=A -- <file>` finds the commit.
- Otherwise break the behavior at its boundary: `>` to `>=`, an off-by-one, or a dropped step.
- Run the test and its proposed partner. Revert, and confirm that `git diff` shows no production change.

## 5. Prune

- Delete and rewrite as classified.
- Delete fixtures, helpers, mocks, and snapshot files that only the deleted tests used.
- Delete production code only when nothing but the deleted tests reached it. Report dead code that was already there, and leave it.
- Commit each category on its own, so any one can be reverted.

## 6. Verify

- The suite in scope passes. Run the full suite too if production code or a shared helper changed.
- The coverage gate, if the repo has one, still passes.
- The test count dropped by exactly the number of deletions.
- For each deleted test that claimed a behavior, break that behavior once. A surviving test fails, or the ledger says why no test needs to.

## Report

- A ledger with each deleted or rewritten test, its category, and the surviving test that guards its behavior.
- The close calls, with the break you tried and the result.
- A lint rule for each category that could have stopped it.
- The test count and run time, before and after.

## Example

```diff
--- a/pricing.test.ts
+++ b/pricing.test.ts
@@ rewritten: the expected value repeated the code's logic @@
 test("applies the discount", () => {
-  const price = 100;
-  expect(applyDiscount(price, 0.2)).toBe(price - price * 0.2);
+  expect(applyDiscount(100, 0.2)).toBe(80);
 });
--- a/cart.test.ts
+++ b/cart.test.ts
@@ rewritten against what callers see: it asserted private state @@
 test("adds an item to the cart", () => {
   const cart = new Cart();
   cart.add(book);
-  expect(cart._items.length).toBe(1);
+  expect(cart.total()).toBe(book.price);
 });
@@ deleted: checkout.test.ts already guards the same total @@
-test("total includes tax", () => {
-  expect(cartTotal([book], { tax: 0.1 })).toBe(11);
-});
--- a/export.test.ts
+++ b/export.test.ts
@@ deleted: it guards code that no longer exists @@
-test("legacy exporter is gone", () => {
-  expect(existsSync("src/export/legacy.ts")).toBe(false);
-});
--- a/session.test.ts
+++ b/session.test.ts
@@ deleted, with the production code that only existed for it @@
-test("clears the cache", () => {
-  _resetCacheForTests();
-  expect(_getCacheSize()).toBe(0);
-});
--- a/session.ts
+++ b/session.ts
@@ @@
-export function _resetCacheForTests() { cache.clear(); }
-export function _getCacheSize() { return cache.size; }
```
