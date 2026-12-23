---
title: "TP1, TP2, TP3: what the targets in a crypto signal mean"
description: "What TP1, TP2 and TP3 stand for, what closing at each one pays, and how far away the targets sat on 199 Axion calls with three or more."
date: 2026-12-22T21:05:00Z
author: axion-team
category: guide
tags: [signals, take-profit, risk-management]
cover: ./cover.png
coverAlt: Two-hour chart of S against USDT on Binance from 21 to 29 October 2026, with an Axion short marked where it was posted and its three targets, TP1, TP2 and TP3, which the price reached one after another
sources:
  - title: "Axion: the S short of 22 October 2026, AXN-2026-10-22-00636"
    url: https://axioncrypto.net/performance/AXN-2026-10-22-00636
    read: 2026-12-22
  - title: "Axion: the public ledger, every closed call with its entry and stop (CSV)"
    url: https://axioncrypto.net/performance/ledger.csv?window_days=120
    read: 2026-12-22
  - title: "Axion transparency repository: each call's entries, stop and targets as first recorded"
    url: https://github.com/kutpat/axion-transparency
    read: 2026-12-22
  - title: Bybit SUSDT perpetual 15-minute candles, 22 to 29 October 2026 (when each target was reached)
    url: https://api.bybit.com/v5/market/kline?category=linear&symbol=SUSDT&interval=15&start=1792651500000&end=1793246400000&limit=1000
    read: 2026-12-22
  - title: Binance SUSDT two-hour candles, 21 to 29 October 2026 (the charts)
    url: https://api.binance.com/api/v3/klines?symbol=SUSDT&interval=2h&startTime=1792562400000&endTime=1793318399999&limit=1000
    read: 2026-12-22
  - title: "Bybit API documentation: the reduceOnly parameter"
    url: https://bybit-exchange.github.io/docs/v5/order/create-order
    read: 2026-12-22
  - title: "CoinGecko: Sonic (S)"
    url: https://api.coingecko.com/api/v3/coins/sonic-3
    read: 2026-12-22
---

On 22 October at 06:46 UTC, Pipfessor [posted a short on
S](https://axioncrypto.net/performance/AXN-2026-10-22-00636), the Sonic token, in
Axion's signals. It had a stop on a four-hour close above $0.0576 and three targets:
$0.0507, $0.04725 and $0.04475. Those are TP1, TP2 and TP3. TP stands for take profit,
and each one is a price at which part of the position is closed in profit, nearest
first.

On Bybit, the market Axion's record uses, the price reached TP1 that evening, TP2 two
days after the call and TP3 on 29 October.

![Two-hour chart of S against USDT on Binance from 21 to 29 October 2026. An arrow marks where the short was posted on 22 October, below a dashed red stop line at $0.0576. Three dashed green lines mark TP1 at $0.0507, TP2 at $0.04725 and TP3 at $0.04475. The price falls through them in order.](./three-targets.png "One stop above, three targets below. The candles are Binance spot, which touched TP1 the next afternoon, some hours after Bybit did.")

## What closing at each target pays

Say you buy at $100 with the stop at $95 and targets at $105, $110 and $115. You hold
three units, so $15 is at risk. There are three simple ways to use the targets:

| The price reaches | All out at TP1 | One unit at each | All held for TP3 |
| --- | ---: | ---: | ---: |
| The stop | -$15 | -$15 | -$15 |
| TP1, then the stop | +$15 | -$5 | -$15 |
| TP2, then the stop | +$15 | +$10 | -$15 |
| TP3 | +$15 | +$30 | +$45 |

Closing everything at TP1 pays in three of the four rows and never more than the $15
at risk. Holding for TP3 pays in one. Splitting sits between them: once TP2 is hit,
this trade can no longer lose.

The table leaves the stop at $95 throughout. Move it to the entry once TP1 is hit and
the middle column improves: the second row becomes +$5 and the third +$15, before
fees. The cost is the trade that dips back to $100 and then runs to TP3. It pays +$5
instead of +$30.

## How far away the targets sit

Of the 442 Axion calls that closed between 23 September and 21 December 2026, 199 were
posted with a stop and at least three targets. The most on any call was six. We
measured how far each target sat from the entry, in units of the distance from entry
to stop, and took the median:

| Target | Distance, in stops |
| --- | ---: |
| TP1 | 0.96 |
| TP2 | 1.81 |
| TP3 | 3.04 |

The middle half of the TP1s ran from 0.43 to 1.25 stops. At the median, closing
everything there risks a dollar to make about 96 cents, and that needs more than half
the trades to work, before fees. The further targets are where a trade earns more than
it risked, which is the reason to leave something open for them.

Another 200 calls had a single target, and it is not a TP1 with the rest left out. Its
median distance was 5.8 stops, nearly twice as far as the median TP3.

## Decide the split before you enter

A target says where to close. How much to close there is a separate decision, and it
is easier to make before the trade is open than with the price a few ticks from TP1.
If the call or its updates give a share, use it. If they do not, write yours down with
the entry.

Then place the targets as limit orders with "reduce only" switched on. A reduce-only
order can shrink your position and nothing else. Without it, a target order still
resting after your stop has been hit can open a new trade in the opposite direction,
one you never planned and that has no stop.
