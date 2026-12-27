---
title: "What DCA means in a crypto signal, and how often it fills"
description: "DCA in a signal is a second entry planned in advance. How often it filled on 129 Axion calls, how far away it sat, and what it does to your size."
date: 2026-12-22T21:05:00Z
author: axion-team
category: guide
tags: [signals, position-sizing, risk-management]
cover: ./cover.png
coverAlt: Two-hour bitcoin chart on Binance from 15 to 22 October 2026, with an Axion long marked where it was posted, a yellow line at its second entry of $80,720 and a green line at its first target of $84,500
sources:
  - title: "Axion: the bitcoin long of 15 October 2026, AXN-2026-10-15-00595"
    url: https://axioncrypto.net/performance/AXN-2026-10-15-00595
    read: 2026-12-22
  - title: "Axion: the public ledger, every closed call with its entry and stop (CSV)"
    url: https://axioncrypto.net/performance/ledger.csv?window_days=120
    read: 2026-12-22
  - title: "Axion transparency repository: each call's entries and stop as first recorded"
    url: https://github.com/kutpat/axion-transparency
    read: 2026-12-22
  - title: "FINRA: the benefits and limitations of dollar-cost averaging"
    url: https://www.finra.org/investors/insights/dollar-cost-averaging
    read: 2026-12-22
  - title: Bybit BTCUSDT perpetual 15-minute candles, 15 to 21 October 2026
    url: https://api.bybit.com/v5/market/kline?category=linear&symbol=BTCUSDT&interval=15&start=1792076400000&end=1792598400000&limit=1000
    read: 2026-12-22
  - title: "Bybit: the kline endpoint used for the 15-minute candles of all 129 calls"
    url: https://bybit-exchange.github.io/docs/v5/market/kline
    read: 2026-12-22
  - title: Binance BTCUSDT two-hour candles, 14 to 22 October 2026 (the charts)
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=2h&startTime=1792000800000&endTime=1792670399999&limit=1000
    read: 2026-12-22
---

On 15 October at 15:13 UTC, Bitcoin Wizard [posted a bitcoin
long](https://axioncrypto.net/performance/AXN-2026-10-15-00595) with two entries: one
at market, with bitcoin near $82,200 on Bybit, and a second at $80,720 marked "DCA".
The price came down to the second one three days later, at about 20:15 UTC on 18
October. On 21 October it reached the first target, $84,500.

![Two-hour bitcoin chart on Binance from 14 to 21 October 2026. An arrow marks the first entry on 15 October. Dashed lines mark the first target at $84,500, the second entry at $80,720 and the stop at $78,924. The price dips to the second entry on 18 October, then rises to the target on 21 October.](./two-entries.png "The second entry sat between the first one and the stop. The price touched it once, on 18 October, and then went to the target.")

## The same three letters, two meanings

DCA stands for dollar-cost averaging. For a saver, as FINRA describes it, that means
investing equal amounts at regular intervals whatever the market does. There is no
stop and no target, only a schedule.

In a signal it is narrower. A DCA is a second order at a named price, set before the
trade starts, on the losing side of the first entry: below it on a long, above it on a
short. If it fills, your average entry improves. Both parts share one stop.

What makes it a plan is that the price and the stop are fixed in advance. Fix your
size in advance too, because a call does not always say how to split it. Buying more
because a trade is going against you, or moving the stop down to make room for another
entry, is a different trade with a bigger loss at the end of it.

## How often the second entry fills

230 of the 442 Axion calls that closed between 23 September and 21 December 2026 had
more than one entry. We took the 129 that went in at market, had a further level
waiting and could be followed on Bybit, and checked 15-minute candles until each call
closed.

| Before the call closed | Calls |
| --- | ---: |
| Second entry reached | 56 (43%) |
| Not reached | 73 (57%) |

The median second entry sat about 6% from the price at posting, two-thirds of the way
to the stop. When it was reached, that typically took more than a day.

So more often than not, the first entry is the whole trade. If you skip it and wait
for the better price, you miss those trades, and you are filled only on the ones that
went against you first.

Cancel the second order when the call closes. Within about ten days of the post the
price had been to 96 of the 129 levels, in many cases after the trade was already
over.

## What that does to your size

Take a hypothetical long at $100 with a second entry at $94 and the stop at $91. The
second entry is two-thirds of the way to the stop, like the typical call above. You
buy one unit at each.

| | First entry only | Both filled |
| --- | ---: | ---: |
| Average entry | $100 | $97 |
| Loss at the stop | $9 | $12 |
| Profit at $109 | $9 | $24 |

The first unit carries $9 of the $12 at risk. The second adds only $3, because it is
bought close to the stop, and it more than doubles the profit if the trade works.

Two things follow. Size from the $12, the loss with both filled, or the stop will cost
a third more than you planned. And when only the first entry fills, which is the more
common case, you still have three-quarters of the planned risk on. There is no need to
add at a worse price to make up the rest.

The sums for a real account are in [how much to risk on one crypto
trade](/how-much-to-risk-on-one-crypto-trade/).
