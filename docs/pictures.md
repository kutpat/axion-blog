# Pictures

Most readers arrive from Discord on a phone. A good picture saves them work:
they see the fall, the levels or the screen at a glance instead of holding
numbers in their head. This page says when a post needs one, what makes one
easy to understand, and how to take the two kinds the repository can make for
you.

## When a post needs a picture

Plan the pictures with the outline: for each section, is there something the
reader should see? A picture earns its place when the text asks the reader to:

- follow a price move: show the chart of that window;
- keep levels apart, such as an entry, a stop, a target or a liquidation
  price: mark them on the chart;
- use a tool or find something on a screen: show the screen, with the
  example typed in;
- picture what a call or a bot message looked like: show the real one.

Roughly one picture for each section that is built on prices, levels or a
screen. A section of plain argument needs none, and three in a 1,000-word post
is plenty. Never add one just to break up the text.

The checker warns about a post of more than 600 words with no picture in the
text, and about more than 400 words of paragraphs in a row. Keep a post
text-only only when nothing in it is visual, and say so in the pull request.

## Real pictures, not designed ones

Use real material: a chart of real candles, a screenshot of a real page, a
capture of a real Discord message. It is what nobody else can show, and it
looks like a person made it, because one did.

Never design an "infographic": dark cards with glowing edges, slogan titles
inside the picture, numbers in coloured pills, rows of icons, shapes filled
with gradients. They read as generated, and the reader has to decode them
instead of seeing the point (owner, 2026-12-06). If numbers need comparing,
write a Markdown table; the page styles it.

## What makes a picture easy to understand

- **One point per picture.** Know the sentence it proves before you take it,
  and choose the window or the crop that shows it.
- **Marked the way a trader marks a chart.** A line at a level with a few
  words on it, an arrow at a candle. Two to four marks, never a paragraph.
- **Nothing covering what the reader should look at.** No title or label on
  top of the price action.
- **Cropped to what matters.** A screenshot shows the part of the screen the
  text talks about, and nothing else.
- **Readable on a phone.** The picture is shown about 330px wide. `pnpm shot`
  sizes for that; a screenshot you take yourself must be cropped tight enough
  that its text is still readable at 375px.
- **The same numbers as the text.** A figure in a picture is a claim like any
  sentence: it goes in the claims table and matches the text exactly.
- **Alt text** says what the picture shows and the point it makes, for someone
  who cannot see it. **The caption** says what to look at, and anything needed
  to read it right: the timeframe, the assumptions behind a level.

## Taking them: pnpm shot

Describe the picture in a few lines in a file next to the post, then take it:

    pnpm shot src/content/posts/<slug>/liquidations.shot.yaml

That saves `liquidations.png` beside the description. Commit both: the
description is where a reviewer checks every level and every typed-in value.
To change the picture, change the description and run the command again; never
edit the picture by hand. A post folder instead of a file takes every
description in it. Lines starting with `#` are notes for the reviewer: put the
sums behind a level there.

The command needs a browser: Chrome or Edge if one is installed, otherwise run
`pnpm exec playwright install chromium` once.

### A chart of real candles

```yaml
# Liquidation of a 20x long bought at the high, isolated margin at a 0.4%
# maintenance rate, before fees: 48,980 x (1 - 1/20) / (1 - 0.004) = 46,718
kind: chart
symbol: BTCUSDT
interval: 5m
from: 2026-12-04T20:00Z
to: 2026-12-05T00:00Z
lines:
  - price: 46718
    label: 20x long liquidated
    colour: red
marks:
  - at: high
    label: Long bought here
  - at: low
    label: Low
    colour: white
```

The candles are Binance's public data, drawn by TradingView's own chart
library in TradingView's colours, so the picture looks like the charts traders
use every day.

- `lines` are dashed lines across the chart, labelled at the price axis.
- `marks` are arrows on one candle: `high`, `low`, or a time such as
  `2026-12-04T23:05Z`. `side: below` puts the arrow under the candle.
- Colours: `red`, `green`, `yellow`, `blue`, `white`. Red and green mean loss
  and gain, as everywhere on the blog; yellow points at the one thing to look
  at.
- At most four lines and four marks. Labels of a few words.
- `interval` is the candle length (`5m`, `1h`, `4h`, `1d` and so on). Pick
  the window first, then a length that gives it about 30 to 120 candles.

The command prints when the price first reached each line, which is what a
caption can say, and the entry the post's `sources` need. The small
TradingView logo in the corner is the library's attribution: leave it.

### A screenshot of a page on axioncrypto.net

```yaml
# The position-size example: $10,000 account, 1% risk, stop 5% below.
kind: page
url: https://axioncrypto.net/tools/position-size
fill:
  Account size: 10000
  Risk per trade: 1
  Entry: 50000
  Stop: 47500
from: text="Entry"
to: ol
```

- `fill` types into fields by the label shown next to them.
- `from` and `to` crop the picture from one element to another. `text="Entry"`
  is the element whose whole text is "Entry"; plain CSS works too. Without
  them you get the whole screen.
- `width` is the window width: 430 by default, a phone held upright.
- `click`, `hide` and `wait` are there for pages that need them.

Only Axion's own pages, and never a results page: Axion's performance figures
appear only in the `::figures` box (AGENTS.md, rule 7). Analytics are blocked
while the picture is taken, so it adds nothing to Axion's visitor figures.

### Covers

`pnpm chart --symbol BTCUSDT --interval 5m --from 2026-12-04T20:00Z --to
2026-12-05T00:00Z --out src/content/posts/<slug>/cover.png` draws a wide chart
of a real move, in the blog's own colours, for the top of a post. It is for
covers only.

## Pictures you take yourself

Screenshots of other sites (an exchange's order form, a news headline),
captures of Discord calls and bot messages, and photos are taken by the
writer. Crop each to the part that matters, mark it with a line or an arrow if
it needs one, and check what else is in the frame: no member's private details,
and no other community's name, logo or invite ([claims.md](claims.md)). Save a
Discord capture into the post folder; Discord's own links expire.

## The standard every picture meets

- Sharp on a phone: a cover at least 1200px wide (1600x900 is ideal), a
  picture in the text at least 800px wide.
- Text readable at 375px wide, which is a phone held upright.
- In the post's own folder. Never linked from another site, and never from
  Discord, whose links expire within a day.
- Alt text that says what the picture shows and why it is there. "Chart" or
  "image" is not alt text.
- Under 3 MB. Export at 2400px wide or less.
- No location data. `pnpm fix:images` strips it from phone photos.

## Stock and generated pictures

They are allowed, as a last choice. Name the file `stock-...` or `ai-...` and
fill in `credit` in the frontmatter: who made it and under what licence. Avoid
the clichés that say "content farm" before anyone reads a word: golden bulls,
glowing coins, rockets, robots, hooded hackers, laptops covered in green
numbers. A generated picture may illustrate an idea. It may never stand in for
a real screen, chart, figure or person ([claims.md](claims.md)).
