# How a post goes from idea to published

Three sections: writing a post (the writer and their agent), reviewing a pull
request (kutpat), and publishing (kutpat). Claude has commands for each
(`/new-post`, `/fix-post`, `/review-post`); this file is what those commands
follow, so Codex and any other tool can do exactly the same by reading it.

## Writing a post

### 1. Brief

Before writing anything, get answers to all four, from the person you work for:

1. Who is the post for? One reader.
2. What should they know or do after reading it?
3. What does Axion have on this that nobody else has? A call, a figure from the
   ledger, a chart from a real trade, an analyst's own words, a question members
   keep asking.
4. Is there anything we must not say?

If the third answer is "nothing", the post would be generic. Say so, and
suggest an angle that uses Axion's own material instead.

### 2. Research

Follow [research.md](research.md): questions first, primary sources, and the
claims table started as you read.

### 3. Outline

One line per section, in order, and for each section the picture it needs, if
any: the chart, the screen or the capture, and the one thing it shows
([pictures.md](pictures.md)). Show it and wait for an OK before drafting. The
outline is where a weak post is cheapest to fix.

### 4. Draft

- `pnpm new-post "Your title"` creates `src/content/posts/<slug>/index.md` as a
  draft. Fill in the frontmatter as you go, `sources` included.
- Pictures go in the same folder and are linked as `./name.png`. Real charts
  and screenshots of axioncrypto.net: write a `.shot.yaml` and run
  `pnpm shot` ([pictures.md](pictures.md)). Anything else, ask the writer for
  the screenshot or capture.
- Performance figures: `pnpm figures`, then `::figures{snapshot=<date> window=30}`.
- Write to [writing.md](writing.md). Keep `draft: true` until the writer says
  the post is ready.

### 5. Fact-check

A separate pass that re-opens every source and confirms every row of the
claims table, and finds the claims that are missing from it.

- Claude: hand the post and the table to the `fact-checker` agent.
- Codex or by hand: start a fresh pass. Open each source again; do not rely on
  what you remember from drafting.

Fix or cut everything that is not confirmed.

### 6. Edit

A separate pass against [writing.md](writing.md), applying the editor's tests
paragraph by paragraph.

- Claude: hand the post to the `editor` agent, then apply its edits or say why
  not.
- Codex or by hand: read the post as if someone else wrote it, with the tests
  in front of you.

### 7. Checks

`pnpm check` until there are no errors. For every warning you keep, have a
reason you can write down. In Claude the writing check also runs after every
edit; for everyone it runs again before each commit, and again in CI.

### 8. Preview

`pnpm dev`, then open http://localhost:4321/<slug>/. Look at it on desktop and
at phone width (375px). Show the writer. In a browser-only session, open the
preview link that appears on the pull request a few minutes after it opens.

### 9. Pull request

When the writer says it is ready:

1. Branch `post/<slug>`. Remove `draft: true`.
2. Commit with a short plain subject: "Add post on position sizing".
3. Push and open the pull request. The template asks for: what the post is
   and who it is for, the claims table, the fact-check result, what you were
   unsure about, and the preview check.
4. Give the writer the link. The preview link appears on the pull request when
   the preview build finishes.

No AI co-author lines and no "Generated with" footers in commits or pull
requests.

### After review

If kutpat asks for changes, they arrive as a review comment. In Claude, run
`/fix-post`. Otherwise: switch to the branch, read every comment, fix each,
run `pnpm check`, push, and reply on the pull request with what changed for
each comment.

## Reviewing a pull request (kutpat)

1. **Scope.** `gh pr diff <n> --name-only`. If anything outside
   `src/content/posts/` and `src/content/authors/` changed, it is a code
   change: look at it as code before anything else. A change to `tools/`,
   `.github/`, `.claude/`, `docs/`, `package.json` or the lockfile can switch
   the guardrails off.
2. **CI green**, then `pnpm check` locally on the branch as well.
3. **Read the post** against [writing.md](writing.md) and
   [claims.md](claims.md), with the editor's tests.
4. **Re-verify**: every performance figure, every fact about Axion, every
   mention of another company, and at least three other claims from the table,
   chosen at random. Open the source each time.
5. **Pictures and layout** on the preview link, at desktop, 375px and 320px.
   Each picture makes one point, looks real rather than designed, and its
   numbers match the text and its `.shot.yaml`.
6. **Verdict**: publish, or the changes needed, each with the line and the
   reason. Changes go back as one review comment.

## Publishing (kutpat)

1. Squash merge the pull request with the admin bypass:
   `gh pr merge <n> --squash --admin`, or tick "bypass rules" in GitHub. The
   main ruleset refuses every merge that does not use it, which is what stops
   anyone else from merging. The title becomes the commit subject on main, so
   it should be short and plain.
2. Publish a GitHub Release from main: a new post bumps the minor version
   (v1.3.0), a correction the patch (v1.3.1). The release notes list the posts
   by title.
3. The release workflow builds the site from the tag, deploys it, checks the
   live version through https://blog.axioncrypto.net/version.txt, checks every
   page in the sitemap answers, and tells search engines about the pages. It
   posts to the blog's Discord deploy webhook when it starts and when it
   finishes, fails or is cancelled.
4. A green run is not the last word. Open each new post on
   blog.axioncrypto.net at desktop and phone width.
5. To roll back: re-run an earlier release's workflow, or use the deploy key's
   `rollback` command on the server.
6. Share the post in Discord by hand.
