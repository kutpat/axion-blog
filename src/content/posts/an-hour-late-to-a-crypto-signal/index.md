---
title: "An hour late to a crypto signal: what is left of the trade"
description: "How to work out what is left of a crypto call you saw late, and what size to use, with how far the price moved after 292 Axion calls."
date: 2026-12-22T16:44:00Z
author: axion-team
category: guide
tags: [signals, risk-management, position-sizing]
cover: ./cover.png
coverAlt: Half-hourly bitcoin chart on Binance from 13 to 15 December 2026, with an Axion short marked where it was posted at 15:10 UTC on 13 December, its stop at $48,600 above and its target at $45,618.60 below, which the price reached at 22:33 UTC on 14 December
sources:
  - title: "Axion: the bitcoin short of 13 December 2026, AXN-2026-12-13-00931"
    url: https://axioncrypto.net/performance/AXN-2026-12-13-00931
    read: 2026-12-21
  - title: "Axion: the public ledger, calls closed in the 90 days to 21 December 2026, with their stops (CSV)"
    url: https://axioncrypto.net/performance/ledger.csv?window_days=90
    read: 2026-12-21
  - title: "Axion transparency repository: each call's posting time and entries as first recorded"
    url: https://github.com/kutpat/axion-transparency
    read: 2026-12-21
  - title: Bybit BTCUSDT perpetual one-minute candles, 15:10 to 18:10 UTC on 13 December 2026
    url: https://api.bybit.com/v5/market/kline?category=linear&symbol=BTCUSDT&interval=1&start=1797174600000&end=1797185400000&limit=200
    read: 2026-12-21
  - title: "Bybit: the kline endpoint used for the minute candles of all 292 calls"
    url: https://bybit-exchange.github.io/docs/v5/market/kline
    read: 2026-12-21
  - title: Binance BTCUSDT one-minute candles, 14:55 to 16:15 UTC on 13 December 2026 (the chart in the text)
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1m&startTime=1797173700000&endTime=1797178499999&limit=1000
    read: 2026-12-21
  - title: Binance BTCUSDT 30-minute candles, 13 to 15 December 2026 (the cover chart)
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=30m&startTime=1797152400000&endTime=1797299999999&limit=1000
    read: 2026-12-21
  - title: Axion position-size tool
    url: https://axioncrypto.net/tools/position-size
    read: 2026-12-21
---

On 13 December at 15:10 UTC, Triggerxbt [posted a bitcoin short](https://axioncrypto.net/performance/AXN-2026-12-13-00931)
in Axion's signals: in at market, a stop at $48,600 and a target at
$45,618.60. Axion's record puts the entry at $47,993. An hour later bitcoin
was at $47,808.20 on Bybit, 0.4% lower. The short was working, and anyone
entering then got a worse trade: the target had been 3.9 times as far away as
the stop, and now it was 2.8 times.

First check how a call goes in. Of the 442 Axion calls that closed between 22
September and 21 December 2026, 137 started with a limit order at a named
price. Until the market trades there, you are not late.

## Three steps from the current price

1. Read the updates under the call. Check that it is still open, and use the
   latest stop.
2. Measure from the price you can get now to the stop, then from that price to
   the target. Divide the second by the first: that is what the target pays
   for each dollar at risk.
3. Divide the loss you accept by the distance to the stop. That is your size.

For the bitcoin short, with $100 at risk:

| Bitcoin short | At posting | An hour late |
| --- | ---: | ---: |
| Entry | $47,993 | $47,808.20 |
| To the stop | $607 | $791.80 |
| To the target | $2,374.40 | $2,189.60 |
| Target pays | 3.9 times | 2.8 times |
| Size | 0.165 BTC | 0.126 BTC |

A 0.4% move sounds too small to matter, but the stop was only $607 from the
entry, and the $184.80 move is 30% of that. Keep the first size, 0.165 BTC, an
hour late and the stop costs about $130 instead of $100. The smaller size
fixes the loss. It does not bring back the part of the target that has gone.

![One-minute bitcoin chart on Binance from 14:55 to 16:15 UTC on 13 December 2026. Arrows mark the call at 15:10 and the moment an hour later. Dashed lines show the stop at $48,600, the entry on Axion's record at $47,993 and the entry an hour late at $47,808, further from the stop.](./first-hour.png "Compare the gap from each entry line up to the red stop: $607 at posting, $791.80 an hour late. The candles are Binance spot, which ran about $20 above the Bybit price Axion's record uses.")

Axion's free [position-size tool](https://axioncrypto.net/tools/position-size)
does the last step: type in the price you can get now as the entry. If the
call has a second entry, size the whole plan, as in
[how much to risk on one crypto trade](/how-much-to-risk-on-one-crypto-trade/).

## When a late entry stops paying

Say a call's target is twice as far away as its stop. This is what is left
once the price has gone part of the way to the target without you. The last
column is how often such a trade has to reach its target to break even, before
fees, if it always ends at the target or the stop.

| Move, as a share of the stop distance | Target pays | Wins to break even |
| --- | ---: | ---: |
| None | 2.0 times the risk | 33% |
| 10% | 1.7 times | 37% |
| 25% | 1.4 times | 42% |
| 50% | 1.0 times | 50% |

By the last row a trade that needed one win in three needs one in two. If the
price has moved 25% towards the stop instead, the target pays 3.0 times the
risk. The entry is better, but the stop is closer and a smaller move hits it.

## How fast calls move after posting

Of the calls that closed in those three months, 301 went in at market with a
stop. We found minute-by-minute Bybit prices for 292 of them. The table shows
how far the price had moved since posting, as a share of the distance to the
stop, whether or not the call had closed by then. "With the call" is up for a
long and down for a short.

| Since posting | Median move, either way | Over 10% with the call | Over 25% with the call |
| --- | ---: | ---: | ---: |
| 15 minutes | 5% | 17% | 5% |
| 30 minutes | 6% | 20% | 7% |
| 1 hour | 11% | 28% | 11% |
| 4 hours | 17% | 34% | 21% |

These are price moves, not results. The last two columns leave out the calls
that had moved towards their stop, where a late entry gets a better price, not
a worse one.

Half an hour after posting, four calls in five had not run away: they were
still near the price at posting, or on the stop's side of it. After an hour,
28% had moved with the call by more than a tenth of their stop distance, and
11% by more than a quarter. The bitcoin short was one of that 11%.

The tighter the stop, the sooner that happens. The median stop in this group
was 5.7% from the price, so a 1% move is less than a fifth of it. On the
bitcoin short the stop was 1.3% away, and the same 1% is about four fifths.

## Waiting for the price to come back

The other choice is a limit order at the price when the call was posted. After
an hour, 82 of the 292 calls had moved more than 10% with the call. Over the
next three hours, 48 of those 82 traded at their posting price again. At the
other 34, the order would still have been waiting.

A fill is not always good news. It means the price has turned back towards the
stop, and 14 of those 48 calls had closed by the end of the minute it came
back, so the order would have entered a call that was already over.

The bitcoin short came back at 18:00 UTC. By then it was no longer the call
that had been posted: at 16:37 UTC its stop had moved to $48,300, so a short
filled at $47,993 had $307 to the stop, not $607. For the same $100 loss that
is 0.326 BTC, about twice the size at posting, with a stop half as far away.
The price reached the target at 22:33 UTC the next evening. The call's page also
logs a first partial target at 16:37 UTC on 13 December, which is why it lists
"Target reached" before the exit.
