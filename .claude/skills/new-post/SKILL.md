---
name: new-post
description: "Write a new Axion blog post from brief to pull request: interview, research, outline, draft, fact-check, edit, checks, preview, pull request. Use whenever someone asks for a new blog post or article."
---

# Write a new post

Follow `docs/workflow.md`, section "Writing a post", step by step. Do not skip a
step because the request sounds simple. The summary below is the order; the
workflow file has the detail and wins if the two ever differ.

1. **Read first**: `AGENTS.md`, `docs/writing.md`, `docs/claims.md`,
   `docs/research.md`, `docs/axion-facts.md`, `docs/pictures.md`,
   `docs/examples/rewrites.md`, and at least one published post in
   `src/content/posts/`.
2. **Interview the writer** before anything else. Ask all four, in one
   message, and wait:
   - Who is this post for? One reader.
   - What should they know or do after reading it?
   - What does Axion have on this that nobody else has? (a call, a figure from
     the ledger, a chart, an analyst's own words, a question members ask)
   - Is there anything we must not say?
   If the third answer is "nothing", say plainly that the post would be
   generic, and suggest an angle that uses Axion's own material instead.
3. **Research** per `docs/research.md`. Write the claims table as you go.
4. **Outline**: one line per section, and for each section the picture it
   needs, if any: what it shows and the one point it makes. Show it to the
   writer and wait for an OK.
5. **Draft**: `pnpm new-post "<title>"`, then write in that folder. Take real
   charts and axioncrypto.net screenshots with `pnpm shot`; ask the writer for
   any other screenshot or capture. Never draw an infographic
   (`docs/pictures.md`). Performance figures only through `pnpm figures` and
   `::figures`.
6. **Fact-check**: give the draft and the claims table to the `fact-checker`
   agent. Fix or cut everything it cannot confirm.
7. **Edit**: give the draft to the `editor` agent. Apply its edits, or say why
   not.
8. **Checks**: `pnpm check` until there are no errors. Explain any warning you
   keep.
9. **Preview**: `pnpm dev`, open the post at http://localhost:4321 in the
   browser pane, at desktop width and at 375px, and check every picture is
   readable there. Show the writer.
10. **Pull request** when the writer says it is ready: branch `post/<slug>`,
    remove `draft: true`, commit with a short plain subject, push, and open the
    pull request with the template filled in, including the claims table and
    the fact-checker's result. Give the writer the pull request link and tell
    them a preview link will appear on it within a few minutes.
