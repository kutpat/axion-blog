# Start here

This is how you write for the Axion blog. You do not need to know how websites
or Git work: your AI agent does that part. You bring the idea, the material
and the judgement. kutpat reviews every post and publishes it.

## How it works, in one paragraph

You ask your agent for a post. It interviews you, researches the topic,
writes a draft, checks every fact a second time, edits out anything that reads
as generated, and runs the automatic checks. When you are happy, it sends the
post to kutpat as a "pull request". A preview link shows you the post exactly
as it will look. kutpat reads it, and either publishes it or sends it back
with notes, which your agent then fixes.

## Before your first post (once)

1. **Make a GitHub account** at https://github.com/signup and turn on two-step
   sign-in (Settings, Password and authentication).
2. **Send kutpat your GitHub username.** You will get an email invitation to
   the `kutpat/axion-blog` repository. Accept it.
3. **Pick how you want to work.** All three use the same rules and the same
   checks, so choose whichever is most comfortable.

### Option A: Claude or Codex on your own computer (recommended)

You see the post exactly as it will look before anyone else does.

1. Install **Git** from https://git-scm.com/downloads (on Windows, keep the
   default options: they include Git Bash, which the automatic checks need).
2. Install **Node.js 24 (LTS)** from https://nodejs.org.
3. Install the **Claude desktop app** (https://claude.ai/download) or the
   **Codex** app, and sign in.
4. Open a new session and say:
   > Clone https://github.com/kutpat/axion-blog into my Documents folder, open
   > it, and get it ready to run.

   Approve what it asks. If a browser window asks you to sign in to GitHub,
   do it. The agent installs what is missing (`pnpm install`) and can start
   the preview (`pnpm dev`).
5. From then on, open a session in that `axion-blog` folder.

### Option B: in the browser only

Nothing to install. You do not see the designed page until the pull request's
preview link appears, a few minutes after the agent opens it.

- **Claude**: go to https://claude.ai/code, connect GitHub, choose
  `kutpat/axion-blog`.
- **Codex**: go to https://chatgpt.com/codex, connect GitHub, choose
  `kutpat/axion-blog`.

If the repository is not in the list, tell kutpat: the app has to be allowed
on the repository first.

## Writing a post

Say what you want to write about. In Claude you can type `/new-post`. For
example:

> /new-post A post on how much to risk per trade, for people who got
> liquidated once and want to understand why.

Your agent will then:

1. **Ask you four questions** first: who the post is for, what they should
   take away, what Axion has on this that nobody else has (a real call, a
   chart, a figure, an analyst's words), and what we must not say. Answer them
   properly. The third one decides whether the post is worth publishing.
2. **Research** the topic and keep a list of every fact with its source.
3. **Show you an outline.** Say yes or change it.
4. **Write the draft** and show you the preview.
5. **Fact-check** it in a separate pass, and **edit** it in another.
6. **Run the checks.** If it reports errors, it fixes them.
7. **Open the pull request** when you say it is ready, and give you the link.

## After you send it

- A **preview link** appears on the pull request within a few minutes. Open it
  on your phone too: most readers come from Discord on a phone.
- kutpat reviews it. Either it is **published** (you will see it at
  blog.axioncrypto.net), or it comes back with **notes**.
- If it comes back, open a session and say `/fix-post` (Claude) or "fix the
  review on pull request 12" (any agent).

## The rules in one screen

1. Research first. Every fact has a source the agent actually opened.
2. Every post needs something only Axion could say.
3. No promises: nothing guaranteed, risk-free, or sure. A post is never advice.
4. Never put Axion in a bad light: no talk of losing calls, losing streaks or
   bad weeks, no criticism of Axion, its analysts or its members.
5. Axion's performance figures appear only in the standard figures box, from a
   dated snapshot. Never typed into a sentence.
6. Never link to another community. Name them in plain text if you must.
7. Nothing private: no member emails, DMs, tickets, payments, revenue.
8. No em dashes, no emoji, no hype. Plain and specific.
9. Pictures: a long post shows what it talks about, such as the chart of a
   move or a tool with the example typed in. Real material, never designed
   graphics: your agent can take real charts and screenshots of axioncrypto.net
   itself, and will ask you for anything else. Stock or AI pictures need a
   credit line and must never pretend to be a real screen or result.
10. The repository is public. Drafts can be read by anyone. Keep anything
    secret, like an unannounced launch, off GitHub until it is ready to publish.
11. You never publish. kutpat does.

The full rules are in `AGENTS.md` and the `docs/` folder. Your agent reads them
before it writes anything; you do not have to.

## Questions people ask

**The check says ERROR. What do I do?** Ask your agent to fix it. Each error
says what is wrong and what to do instead.

**Can I change a post that is already published?** Yes: ask your agent to make
the change and open a pull request. If a fact was wrong, the post will show a
short dated correction at the end. That is on purpose.

**Can I publish it myself?** No. GitHub will not let anyone but kutpat publish,
and that is deliberate.

**Does it matter whether I use Claude or Codex?** No. Both read the same rules,
and the same checks run on every post before it can be published.

**Who is the author?** You decide, when you write the post. kutpat sees it in
the review.
