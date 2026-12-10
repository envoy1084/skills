# Make operations idempotent

Design every operation that changes state to reach the correct end state however many times it runs, wherever the previous run stopped.

Derive each step from the state that exists, not from what the previous run meant to do. Read the current state, compare it with the goal, and apply only the difference.

A run can leave things behind: a lock, a temporary file, a half-written record, or a claimed job. The next run must recognize each as stale from evidence that holds wherever the previous run stopped. Write to a temporary path and rename it into place.

The test: what happens if this runs twice? What if the previous run crashed at each possible point? If the answer depends on what was left behind, add a step that reconciles it.
