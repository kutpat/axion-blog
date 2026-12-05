@AGENTS.md

## Claude only

- Start a post with `/new-post`. Answer review comments with `/fix-post`.
  kutpat reviews pull requests with `/review-post <number>`.
- Before opening a pull request, hand the draft to the `fact-checker` agent and
  then the `editor` agent (`.claude/agents/`). They have not seen your
  reasoning while drafting, which is the point: they read what is on the page.
- A hook runs the writing check after every edit to a post. When it reports an
  error, fix it before you do anything else. Weigh each warning; fix it unless
  there is a real reason not to, and say what the reason was.
- Preview with `pnpm dev`, then open http://localhost:4321 in the browser pane,
  and look at the post at phone width as well as desktop.
