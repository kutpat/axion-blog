# Research and fact-checking

Every topic is researched before anything is written, and double-checked before
it reaches kutpat. A wrong fact on the blog is a wrong fact Axion published,
and the whole brand rests on its numbers being checkable. This file is how
that is done, every time, by people and agents alike.

## The order

1. **Write down the questions** the post has to answer before you search for
   anything. Research without questions collects whatever is easiest to find.
2. **Find primary sources** for each question (see the ladder below).
3. **Start the claims table** as you read, not after you write.
4. **Write only what the sources support.** If something cannot be confirmed,
   cut it or say plainly that it is not known.
5. **Fact-check in a separate pass** that re-opens every source (in Claude,
   the `fact-checker` agent; in Codex or by hand, a new pass that does not rely
   on what you remember from drafting).
6. **Put the sources in the frontmatter** and the claims table in the pull
   request.

## Which sources count

From best to worst. Use the highest rung that has the fact.

1. **Primary data and documents.** Exchange market data and announcements, a
   protocol's own documentation, on-chain explorers, a regulator's own page,
   a court filing, a company's own statement.
2. **Axion's own public record.** axioncrypto.net, the ledger at
   axioncrypto.net/performance, its CSV and its figures JSON, and the
   transparency repository linked from there.
3. **Reputable reporting that names its sources.** Reuters, Bloomberg, the
   Financial Times, the Wall Street Journal, CoinDesk, The Block. Use it to find
   the primary source, and cite the primary source when you can.
4. **Data aggregators** (CoinGlass, CoinGecko, CoinMarketCap) for figures they
   compile, such as liquidation totals. Name the aggregator in the sentence:
   their numbers differ from each other and from exchange data.

Never the source of a fact: an AI answer (ChatGPT, Claude, Perplexity), a forum
or Reddit post, a social media post, a YouTube video, an undated page, or your
own memory. An AI assistant may help you find a source. The source is then the
page it led you to, and you open that page yourself.

## The claims table

Every factual claim gets a row: every number, date, name, quote, ranking, and
every "X caused Y". It goes in the pull request description, not in the post.

| # | Claim as written in the post | Source URL | The sentence or data on that page | Read on |
| --- | --- | --- | --- | --- |
| 1 | (the sentence, exactly as in the post) | (the page) | (the words or numbers on that page that prove it) | (date) |

A claim that has no row is not ready to publish.

## Crypto facts that go wrong most often

- **Prices move by the minute.** A price is only a fact with its time, its
  time zone (UTC) and its venue: "on Binance at 14:00 UTC on 3 December".
- **Percentages need both ends.** From what price to what price, over what
  period. Recompute every percentage yourself.
- **Daily candles depend on the venue and the cut-off.** Say which exchange and
  that days run 00:00 to 24:00 UTC.
- **Liquidation totals are estimates** from aggregators, and they differ.
  Name the source in the sentence and say "about".
- **Tickers are not unique.** Check the token is the one you mean (chain,
  contract address on the project's own site).
- **Causes are claims too.** "BTC fell because of X" needs a source that says
  so, and even then it is "was reported to", not certain.
- **Regulation changes and differs by country.** Only the regulator's own page
  or the law itself, with its date.

## Axion's own facts and figures

- Facts about Axion come only from [axion-facts.md](axion-facts.md) or the live
  site, with the page as the source.
- **Axion's performance figures appear only in the figures box**: run
  `pnpm figures`, then use `::figures{snapshot=<date> window=<days>}`. Never
  type a figure into a sentence ([claims.md](claims.md)).
- A single call is linked to its page on axioncrypto.net/performance, which is
  the record. Describe it from that page and from what the analyst actually
  posted.
- **Never type a price for an Axion plan.** Prices change, and a stale one is a
  false claim. Link https://axioncrypto.net/membership.

## Quotes

- An analyst's or member's words are quoted exactly as they posted them, with
  the date. They may be cleaned (Discord emoji codes, stray formatting, length)
  but never reworded.
- Reasoning the analyst did not write down is labelled as the writer's reading:
  "Our reading of the chart is...", never put in their mouth.
- Consent is held for Axion's own community. A non-member's words or handle,
  or another company's material, need kutpat's OK first.

## When a published post turns out wrong

Fix it, set `updated` to the date and `changes` to one sentence saying what
changed and what it was before ("Corrected the day's low, which was taken from
the wrong exchange."). The post then shows the correction at the end. Never
change a figure silently.
