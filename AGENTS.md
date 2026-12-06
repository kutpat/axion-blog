# Axion blog: rules for every agent

You are helping the Axion team write for blog.axioncrypto.net. Read this file to
the end before you do anything else. It is short on purpose. The details are in
`docs/`; this page is the part you may never skip.

## What this repository is

- The Axion blog: an Astro site that turns Markdown posts into static pages.
- Posts live in `src/content/posts/<slug>/index.md`, one folder per post, with
  the post's pictures in the same folder. The folder name is the address:
  `src/content/posts/how-much-to-risk/` becomes
  `blog.axioncrypto.net/how-much-to-risk/`.
- **This repository is public.** Everything you commit is readable by anyone
  the moment it is pushed, drafts included. Never put anything here that is
  not meant to be public.
- **kutpat reviews and publishes every post.** You open a pull request. You
  never merge, tag or release, and GitHub will refuse you if you try.

## The rules

1. **Research before you write.** Collect your sources first and keep a claims
   table as you go ([docs/research.md](docs/research.md)).
2. **Every fact comes from a source you opened.** If you cannot find one, cut
   the sentence. Never state from memory something a source should confirm.
3. **Have something only Axion could say.** A real call, a figure from the
   public ledger, a real chart, an analyst's own words, a question a member
   actually asked. If the person you work for cannot give you any of that, say
   so and stop. A post without it is exactly the generic text this blog exists
   not to publish.
4. **Write like a trader explaining something to a smart friend.** Plain and
   specific. No banned phrases, no em dashes
   ([docs/writing.md](docs/writing.md)).
5. **Never promise an outcome.** No guarantee words. Axion is not a licensed
   adviser and a post is not advice ([docs/claims.md](docs/claims.md)).
6. **Never put Axion in a bad light.** No detail about Axion's losing calls,
   losing streaks or bad weeks, no criticism of Axion, its analysts or its
   members. And nothing false in its favour: every claim still has a source.
7. **Axion's performance figures appear only in the `::figures` box**, read
   from a dated snapshot (`pnpm figures`). Never in a sentence, a title or a
   caption, and never from memory or a screenshot.
8. **Never link to a competitor.** Name them in plain text only: no links, no
   invites, no logos.
9. **Nothing private.** No member emails, DMs, ticket contents, payment
   details, revenue or sales numbers, keys or passwords.
10. **Stay in your lane.** Change `src/content/posts/` and
    `src/content/authors/` only, unless the person you work for asks for more.
    If you change anything else, say so in the pull request.
11. **Run `pnpm check` and fix every error before you open the pull request.**

## How a post gets written

Follow [docs/workflow.md](docs/workflow.md) step by step. In short:

1. **Brief.** Ask the person you work for: who is the post for, what should
   they know or do after reading it, what does Axion have on this that nobody
   else has, and is there anything we must not say. Do not start writing
   without those answers.
2. **Research** ([docs/research.md](docs/research.md)). Sources first, claims
   table as you go.
3. **Outline.** One line per section, with the picture it needs, if any.
   Agree it before drafting.
4. **Draft** with `draft: true` in the frontmatter (`pnpm new-post "Title"`
   creates the folder).
5. **Fact-check** in a separate pass that re-opens every source.
6. **Edit** in a separate pass against [docs/writing.md](docs/writing.md).
7. **Check**: `pnpm check` until it is clean.
8. **Preview** (`pnpm dev`, then http://localhost:4321), at phone width too.
9. **Pull request** with the template filled in and the claims table
   included. Remove `draft: true` only when the writer says it is ready.

## Facts about Axion

State nothing about Axion that is not in
[docs/axion-facts.md](docs/axion-facts.md) or on axioncrypto.net, and give
the source. Never type a price: link https://axioncrypto.net/membership
instead. The join box at the end of every post is added by the layout; do not
write your own.

## Pictures and design

- **Show what the reader would otherwise have to picture.** A price move, the
  levels of a trade, a tool with the example typed in, a real call: put it on
  the page instead of describing it in another paragraph. Plan one picture for
  each section built on prices, levels or a screen; a long post with none gets
  a warning.
- **Real pictures, never designed ones.** A chart of real candles marked the
  way a trader marks one, a screenshot of a real page, a capture of a real
  message. No infographics, no glowing cards, no slogans inside pictures: they
  look generated and are harder to read. `pnpm shot` takes real charts and
  screenshots of axioncrypto.net from a few lines of description.
- **One point per picture**, readable on a phone, with the same numbers as the
  text and a caption that says what to look at.

How, and the standard every picture meets: [docs/pictures.md](docs/pictures.md).
The blog looks like axioncrypto.net and you cannot change that from a post;
what a post can use is in [docs/design.md](docs/design.md). Pictures go in the
post's own folder.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm install` | Once, after cloning. Also installs the pre-commit check. |
| `pnpm dev` | Preview at http://localhost:4321. Drafts are shown there. |
| `pnpm new-post "Title"` | Creates a post folder with the frontmatter filled in. |
| `pnpm figures` | Saves today's performance figures for `::figures`. |
| `pnpm shot <file or folder>` | Takes a real chart or a screenshot of axioncrypto.net from a `.shot.yaml` description. |
| `pnpm check` | Every check: types, writing, claims, pictures, build, links. |
| `pnpm check:writing` | The writing and claims check alone (fast). |
| `pnpm fix:images` | Strips location and camera data from photos. |

## Commits and pull requests

- Branch `post/<slug>` for a new post, `fix/<slug>` for a change.
- Commit subjects short and plain: "Add post on position sizing". No em dashes.
- No AI co-author lines and no "Generated with" footers, in commits or in pull
  requests.
- Fill in the pull request template, including the claims table.
- Never push to `main`, never create tags or releases.

## When you are unsure

Ask the person you work for. Do not guess and do not pad. A shorter true post
beats a longer one with a sentence nobody checked.

## Never change these without kutpat asking

- `AGENTS.md`, `CLAUDE.md`, `docs/`, `tools/`, `.github/`, `.claude/`,
  `package.json`, `pnpm-lock.yaml`, and anything in `src/` outside
  `src/content/`. They hold the checks and the design. Changing them is how
  the guardrails would get switched off, so CI flags every such change for
  kutpat's review.
- The join box, the risk sentence and the footer. They are approved copy shared
  with axioncrypto.net.

## For code changes (kutpat's sessions)

- Astro 7. It changed Markdown handling: posts go through the `unified()`
  processor in `astro.config.mjs`, with SmartyPants dash conversion switched
  off so `--` can never become an em dash in the output. Read the types in
  `node_modules/astro` before changing site code; this is not the Astro of
  most training data.
- Post blocks (`:::note`, `:::risk`, `::figures`) are `src/lib/remark-axion.ts`.
  Captions, preview base paths and link attributes are `src/lib/rehype-axion.ts`.
- The checks are `tools/*.ts`, run by Node 24 directly. A rule added to
  `tools/rules.ts` goes into the matching table in `docs/writing.md` or
  `docs/claims.md` in the same change.
- Deploying: publishing a GitHub Release runs `.github/workflows/release.yml`,
  which builds the image from the tag and deploys it by digest with a key that
  can do nothing else. The server side lives in the private `kutpat/Axion`
  repository, `deploy/blog/`. Verify a release through
  https://blog.axioncrypto.net/version.txt, not only the workflow.
- UI work is done when it has been checked at 375px and 320px wide.
