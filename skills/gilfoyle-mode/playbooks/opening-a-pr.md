# Opening a PR

Run this only when the user asks for a PR.

1. Rebase into small commits that each make sense on their own. Keep unrelated work out.
2. Run the repository's checks. Paste the result.
3. File the PR with **file-pr**. Title: `type(scope): subject`. Body: under 40 lines, with these headings in order, dropping empty ones: `Why`, `What changed`, `Tradeoffs`, `Blast radius`, `Verification`. Put long logs in a comment and link them.
4. Open it ready for review, not as a draft.
5. Watch it with **babysit-pr** only when the user asks.

**Reply:** the PR link, what it contains, and the state of its checks.
