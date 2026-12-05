---
name: fix-post
description: "Address the review comments on an Axion blog pull request: read every comment, fix the post, re-run the checks, push. Use when someone says the post came back with changes, or asks to fix a review."
---

# Fix a post after review

1. Find the pull request: `gh pr list --author @me` or the number the writer
   gives. Switch to its branch with `git switch <branch>` and `git pull`.
2. Read every comment and review: `gh pr view <number> --comments`. List them
   back to the writer as a numbered list before changing anything.
3. Fix each one. If a comment asks for a fact, research it per
   `docs/research.md` and update the claims table. If you disagree with a
   comment, do not quietly ignore it: say why in your reply.
4. Run `pnpm check` until there are no errors.
5. Commit with a short plain subject ("Address review on position sizing
   post"), push, and reply on the pull request with what changed, comment by
   comment: `gh pr comment <number> --body "..."`.
6. Tell the writer it is back with kutpat.
