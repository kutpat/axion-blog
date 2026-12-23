---
title: "When to move your stop loss to break-even: 153 calls tested"
description: "What the price did after Axion's analysts moved the stop to break-even on 153 calls, and what would have happened with the first stop left in place."
date: 2026-12-22T21:05:00Z
author: axion-team
category: guide
tags: [stop-loss, signals, risk-management]
cover: ./cover.png
coverAlt: Two-hour bitcoin chart on Binance from 3 to 9 November 2026. An arrow marks where an Axion long had its stop moved to the entry at $78,010.70, before the price fell through the entry and later through the first stop at $74,758
sources:
  - title: "Axion: the bitcoin long of 4 November 2026, AXN-2026-11-04-00703"
    url: https://axioncrypto.net/performance/AXN-2026-11-04-00703
    read: 2026-12-22
  - title: "Axion: the public ledger, every closed call with its entry and stop (CSV)"
    url: https://axioncrypto.net/performance/ledger.csv?window_days=120
    read: 2026-12-22
  - title: "Axion transparency repository: when each stop was moved, and the stop and targets as posted"
    url: https://github.com/kutpat/axion-transparency
    read: 2026-12-22
  - title: "Bybit: the kline endpoint used for the 15-minute candles of all 153 calls"
    url: https://bybit-exchange.github.io/docs/v5/market/kline
    read: 2026-12-22
  - title: Bybit BTCUSDT perpetual 15-minute candles, 4 to 9 November 2026
    url: https://api.bybit.com/v5/market/kline?category=linear&symbol=BTCUSDT&interval=15&start=1793776500000&end=1794211200000&limit=1000
    read: 2026-12-22
  - title: Binance BTCUSDT two-hour candles, 3 to 9 November 2026 (the charts)
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=2h&startTime=1793664000000&endTime=1794225599999&limit=1000
    read: 2026-12-22
  - title: "Axion: how the record counts trading costs"
    url: https://axioncrypto.net/performance
    read: 2026-12-22
---

On 4 November at 07:16 UTC, Bitcoin Wizard [posted a bitcoin
long](https://axioncrypto.net/performance/AXN-2026-11-04-00703) in Axion's signals.
The record has the entry at $78,010.70, with the stop on a four-hour close below
$74,758. The first target, $79,800, was reached at about 15:00, and at 15:26 the stop
was moved to the entry.

The next afternoon bitcoin fell back to $78,010.70 and the rest of the position closed
there. Three days later it touched $74,758, and at 08:00 UTC on 9 November came the
four-hour close below it that would have been the first stop. In between it was never
more than $325 above the entry.

![Two-hour bitcoin chart on Binance from 3 to 9 November 2026 with three dashed lines: the first target at $79,800, the entry at $78,010.70 and the stop as posted at $74,758. An arrow marks the moment the stop was moved to the entry. The price rises above the first target, falls through the entry on 5 November and below the first stop from 8 November.](./stop-moved-to-entry.png "After the stop moved, the price came back through the entry on 5 November and was below the first stop on 8 and 9 November.")

That is what the move is for. It has a cost as well: sometimes the price comes back to
the entry, closes the trade, and then goes to the target without you. We counted how
often each happened.

## What happened on 153 calls

195 of the Axion calls that closed between 23 September and 21 December 2026 had their
stop moved to break-even. We could test 153 of them: in profit at the time, with at
least one target not yet touched, and with prices on Bybit to follow. We used Bybit's
15-minute candles, from the first full candle after the move to 1,000 candles after
the post, which is about ten days. Which came first, the nearest untouched target or
the entry?

| After the stop was moved | Calls |
| --- | ---: |
| Next target reached first | 38 |
| Back at the entry first | 111 |
| Neither in the window | 4 |

Then we put the first stop back on those 111, by the rule each call was posted with,
and kept watching. Most of these stops count only when a candle closes past the level.
The rest count on a touch.

| After coming back to the entry | Calls |
| --- | ---: |
| First stop | 59 |
| Next target | 16 |
| Neither in the window | 36 |

On 59 calls the move avoided the first stop. On 16 it gave up a target, typically one
about as far from the entry as the stop was. By the time of the move, 90 of the 111
had already reached a target or closed a part, so this is about what was still open.

The rule matters. If every first stop had been a resting order that fires on a touch,
the split would have been 69 and 14. A stop that waits for a close survives more
wicks, so there is a little less to gain from moving it.

## The market was falling

On Binance bitcoin went from $86,209 to $45,048 over those 90 days, and most of the
153 calls were longs. In a falling market a long that comes back to its entry tends to
carry on down, and that flatters the move to break-even. In a rising market more of
those trades would have turned round and gone to the target.

The 25 shorts had the fall behind them, so they should lean the other way. 13 came
back to the entry; 6 of those went on to the stop and 3 to the target. That is too few
to settle it.

## Moving it early brings you back more often

We also looked at how far the price had travelled when the stop was moved, measured
against the distance from entry to stop.

| Progress at the move | Calls | Back at the entry |
| --- | ---: | ---: |
| Under half a stop | 65 | 50 (77%) |
| Half to one stop | 62 | 46 (74%) |
| One stop or more | 26 | 15 (58%) |

Up to one stop's distance, about three trades in four came back. Beyond it, fewer did.
If you move your stop at the first sign of green, expect to be taken out at your entry
most of the time.

## Break-even still costs the fees

A stop at the exact entry price closes the trade at a small loss. The costs Axion's
record assumes are 0.055% for a market order on each side, plus 0.02% slippage on the
way in and 0.05% on a stop. Together that is 0.18% of the position, or $3.60 on
$2,000. To finish flat, a long's stop has to sit about 0.18% above its entry.
