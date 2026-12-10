# Prove it works

Check every result on the real thing: run the feature, read the actual value, inspect the diff. Proxies do not count. File timestamps, a subagent's report, cached output, and "it compiles" are proxies. When a check fails, suspect how you observed it before you suspect the system.

Script the check when you can. A script that reruns the comparison beats a one-time look. Keep its output where the user can see it. Commit it only when the trail must be auditable later.

A check that proves your change works is not automatically a test worth keeping. **testing-guidelines** decides that.
