---
name: testing-guidelines
description: "Apply when you write, change, or delete a test, or finish a change that might need one. Add a test only when it guards behavior no other test guards, and write it so it fails when that behavior breaks and passes when only the internals change."
---

# Testing guidelines

A test is a standing claim about behavior that every later change must keep. Writing one costs you almost nothing. Every agent after you pays for it on each run, each read, and each refactor it blocks. Add the fewest tests that would catch a real break in what you changed. Prefer no new test over a bad test.

## Proof is not a test

Proving your change works and guarding it for later are two jobs. Prove the change with whatever is fastest: run the app, a scratch script, or a throwaway test. Commit a test only when it guards behavior a caller relies on and no existing test guards it. Delete the throwaway checks before you finish.

## Before you add a test

- Find the tests that already cover the code you changed, and run them.
- If one covers the behavior, add a case to it. Do not start a new test or file.
- Do not test what the type system, a schema, the framework, or a library already guarantees.
- Do not test wiring, re-exports, constants, or code that makes no decision.
- Do not assert that removed code stays removed, unless the removal closed a security hole.

## What to assert

Assert what a caller can observe: return values, the errors it branches on, state it can read back, and what outside systems receive. Private helpers, call order, and intermediate data are implementation.

Check each test against two edits:

- Break the behavior with a wrong value, a skipped or doubled effect, or a boundary off by one. The test must fail.
- Change the internals and keep every observable result. The test must pass.

## Write it from the requirement, not from your code

You wrote the code and the test in one context, so a misunderstanding in one sits in the other too.

- Take the expected value from the requirement, the user's words, or a worked example. Write it as a literal. Never compute it with the logic under test.
- Drive the code through its public interface with concrete input.
- Keep loops and branches out of the test body. Use a table of cases.
- Use real code first, then a fake. Mock only what you do not control: the network, the clock, randomness, or a third-party service.
- Verify a call only when the call is the behavior, such as a charge sent to the payment provider.
- Assert the error type or code that callers branch on, not the message.
- Pair every "this never happens" with a case where it does happen.
- Name the test after the behavior: `rejects an expired token`, not `validateToken 3`.
- Keep snapshots small enough to read in review. Never accept a snapshot change you cannot explain.
- Control time, randomness, and ordering. A test that flakes teaches the next agent to ignore failures.

## Choose the kind of test

- Default to the smallest fast test that goes through a public interface. It can use several real modules.
- Use an integration test when the behavior lives in the wiring, such as a query against a real database.
- Keep end-to-end tests for the few journeys that would hurt users most if they broke.
- When you are about to write several examples of one rule, write one property instead, if the property is easy to state: a round trip, an invariant, or agreement with a simpler reference.

## Bug fixes

When the test path is cheap, reproduce the bug with a failing test first. Then ask why no existing test caught it. If one should have, add the case there. Name the test after the behavior, not the ticket.

## Before you finish

- Break the code each new test guards once, confirm the test fails, and revert. Delete a test that still passes.
- Run each new test three times. Delete a test that flakes, or fix it.
- Never edit a test to match code you are not sure is right. Never weaken an assertion unless the intended behavior changed.
- In your reply, list each new test with the behavior it guards and why no existing test covered it.
