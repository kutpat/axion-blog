# Design

The blog is axioncrypto.net's sibling, not a new brand. A reader moving from
the website to a post and back should not see a seam. The layout, colours and
type are fixed in code; a post cannot change them, and should not try. What a
post controls is its words, its pictures and a few blocks.

## What the blog looks like, and why

- **Dark only**, page `#07090B`, as on the website. There is no light mode.
- **One accent: signal yellow `#F6D72A`**, used sparingly: the join button,
  link underlines, labels. Never as a background for text blocks.
- **Red and green mean loss and gain, and nothing else.** Never decoration.
- **One type family, Schibsted Grotesk**, with weight doing the work (800 for
  titles, 700 for headings, 400 for text), and **JetBrains Mono** for figures,
  dates and small labels. Both are served from the blog itself.
- **One reading column**, about 70 characters wide, at 17.5px. Long lines and
  small type are where readers give up.
- **No pop-ups and no sticky banners.** The join band at the end of a post and
  of the front page is the only call to action.

## The layout, and what drives it

The structure follows ilert's blog (owner, 2026-12-05). Most of it builds
itself from the frontmatter and the headings; a writer controls it through a
few fields, never through code.

- **Front page**: a hero with category chips, then a bento grid in blocks of
  four: the newest post of each block as a large shaded card with its cover,
  the next three as compact entries beside it, blocks alternating sides. A
  block with one post left over lies wide, cover beside text. Then a "Start
  here" row and the join band.
- **Category chips** appear only for categories that have posts, and each has
  its own page at `/category/<category>/`.
- **"Start here"** lists posts with `pick: true` in their frontmatter. An
  editor's choice: keep it to the three or four posts a newcomer should read
  first.
- **A post page** on a wide screen has three columns: share buttons on the
  left, the article, and a "Contents" list on the right that marks the
  section being read. On phones and tablets the share buttons sit under the
  author and the contents fold into a box above the article.
- **The contents** are built from the post's `##` and `###` headings, so good
  headings matter twice. A post with fewer than two `##` sections gets none.
- **After the article**: tags, the sources in a box that opens on tap, the
  author box, the join band, and three related posts (same category first).
- **Covers**: a post without a `cover` gets a generated one: the Axion mark,
  the category and a curve that is unique to the post, never a figure. A
  writer's own picture replaces it, and a real one is always better.

## What a post can use

| Block | Write | Use it for |
| --- | --- | --- |
| Heading | `## Section`, `### Sub-section` | Long posts only, roughly one per 300 to 400 words. |
| Picture with caption | `![What it shows](./chart.png "Caption")` | Any picture. The caption says what to look at. |
| Aside | `:::note` ... `:::` | Something the reader should not miss. At most two per post. |
| Risk aside | `:::risk[Before you size up]` ... `:::` | A risk the reader must weigh. The label in brackets is optional. |
| Performance figures | `::figures{snapshot=2026-12-05 window=30}` | Axion's published results for a window, wins and losses together. |
| Table | Markdown table | Genuinely tabular data: rows that compare the same things. |
| Quote | `> words` | Someone's exact words, with who said them and when. |

That is the whole set. A new kind of block is a code change for kutpat.

## Pictures

There is no restriction on the kind of picture. There is a high bar on
quality, because the first posts decide what the brand looks like.

**Real material is best.** Annotated charts, screenshots of real calls and bot
output, real Discord captures, Axion's brand assets. They are what nobody else
can show.

**Every picture must:**

- be sharp on a phone: a cover at least 1200px wide (1600x900 is ideal), a
  picture in the text at least 800px wide;
- have text that is readable at 375px wide, which is a phone held upright;
- live in the post's own folder. Never link a picture from another site, and
  never from Discord, whose links expire within a day;
- have alt text that says what the picture shows and why it is there, in a few
  words. "Chart" or "image" is not alt text;
- be under 3 MB. Export at 2400px wide or less;
- carry no location data. `pnpm fix:images` strips it from phone photos.

**Charts** follow the rules the Axion lesson charts were built on:

- Choose the teaching point first, then the window of the chart that shows it.
- Never put a banner over the price action. Titles and captions extend the
  canvas above or below the chart.
- Every label on a chart sits on a dark backing plate. Yellow text on a green
  candle is unreadable without one.
- A screenshot with a label is not the same as a picture that argues
  something. Mark the moment the reader should look at.

**Stock photos and generated pictures** are allowed. Name the file `stock-...`
or `ai-...` and fill in `credit` in the frontmatter: who made it and under
what licence. Avoid the clichés that say "content farm" before anyone reads a
word: golden bulls, glowing coins, rockets, robots, hooded hackers, laptops
covered in green numbers. A generated picture may illustrate an idea. It may
never stand in for a real screen, chart, figure or person (see
[claims.md](claims.md)).

## What makes a page look generated

Avoid these, in pictures and in the structure of a post:

- gradient text, glassmorphism, neon glow, purple and blue tech gradients;
- emoji as icons or bullet points;
- a grid of identical icons each with three words under it;
- a "Key takeaways" box at the top of every post;
- a bolded label at the start of every bullet;
- a picture at the top only because posts "should have one". A cover is
  optional. Use one when it shows something.

## Checked at phone width

A post is not done until it has been looked at 375px and 320px wide: pictures
readable, tables scrolling rather than squashing, nothing wider than the
screen. Most readers arrive from Discord on a phone.
