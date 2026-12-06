---
name: review-post
description: "kutpat reviews a blog pull request (scope, checks, writing, claims, facts, pictures and layout) and gets a publish-or-change verdict, then merges and releases on a yes."
disable-model-invocation: true
---

# Review a blog pull request (kutpat only)

Follow `docs/workflow.md`, section "Reviewing a pull request". In short:

1. `gh pr view <n>`, `gh pr diff <n> --name-only`, `gh pr checks <n>`.
2. **Scope.** If anything outside `src/content/posts/` and
   `src/content/authors/` changed, stop and list those files for kutpat
   before going further. A change to `tools/`, `.github/`, `.claude/`,
   `docs/`, `package.json` or the lockfile can switch the guardrails off.
3. **CI** must be green. Then check out the branch and run `pnpm check`
   locally as well.
4. **Read the post in full** against `docs/writing.md` and `docs/claims.md`,
   applying the editor's tests. Note every sentence that fails one.
5. **Re-verify facts.** Every performance figure, every fact about Axion and
   every mention of another company, plus at least three other claims chosen
   at random from the claims table: open the source and confirm the sentence.
6. **Pictures and layout** on the preview link from the pull request (or
   `pnpm dev`), at desktop, 375px and 320px wide. Each picture makes one
   point, looks real rather than designed, and matches the text and its
   `.shot.yaml` (`docs/pictures.md`).
7. **Verdict for kutpat**, short: publish, or the list of changes needed, each
   with the line and the reason.
8. On kutpat's "publish": squash merge with the admin bypass (`gh pr merge <n> --squash --admin`; the ruleset refuses any other merge), then
   publish a release (a new post bumps the minor version, a fix the patch),
   then follow "Publishing" in `docs/workflow.md` to verify it live.
   On "changes": post them as one review comment on the pull request.
