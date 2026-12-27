---
title: "The best time to trade crypto, hour by hour in UTC"
description: "A year of hourly bitcoin data: the two busiest hours, how they shift with New York's clocks, what they are in your time zone, and when Axion's calls arrive."
date: 2026-12-22T21:05:00Z
author: axion-team
category: guide
tags: [bitcoin, market-hours, signals]
cover: ./cover.png
coverAlt: Hourly bitcoin chart on Binance from 2 to 7 November 2026, busy through the week and almost flat on Saturday 7 November, which is marked
sources:
  - title: Binance BTCUSDT hourly candles, 22 December 2025 to 21 December 2026 (the first 1,000 hours; move the dates for the rest)
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1h&startTime=1766361600000&endTime=1769961599999&limit=1000
    read: 2026-12-22
  - title: Binance BTCUSDT 15-minute candles, 8 December 2026
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=15m&startTime=1796688000000&endTime=1796774399999&limit=1000
    read: 2026-12-22
  - title: Binance BTCUSDT hourly candles, 2 to 7 November 2026 (the cover)
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1h&startTime=1793577600000&endTime=1794095999999&limit=1000
    read: 2026-12-22
  - title: "NYSE: core trading session hours"
    url: https://www.nyse.com/markets/hours-calendars
    read: 2026-12-22
  - title: "Axion: the public ledger, every closed call (CSV)"
    url: https://axioncrypto.net/performance/ledger.csv?window_days=120
    read: 2026-12-22
  - title: "Axion transparency repository: when each call was posted"
    url: https://github.com/kutpat/axion-transparency
    read: 2026-12-22
---

Bitcoin's busiest two hours of a winter weekday are 14:00 to 16:00 UTC, when about
three times as much is traded as at 21:00. We measured a year of hourly candles on
Binance's BTC/USDT market, 22 December 2025 to 21 December 2026.

## The busy hours follow New York

| Hour starting (UTC) | US summer time | US winter time |
| --- | ---: | ---: |
| 03:00 | $36m | $44m |
| 10:00 | $37m | $39m |
| 13:00 | $86m | $63m |
| 14:00 | $96m | $117m |
| 15:00 | $83m | $120m |
| 16:00 | $58m | $91m |
| 21:00 | $27m | $36m |

Each figure is the median dollar value traded in that hour, Monday to Friday.

US stocks start trading at 09:30 in New York. That is 13:30 UTC in summer and 14:30
UTC in winter, and bitcoin's volume moves with it: it picks up an hour earlier when
American clocks go forward.

## What that is where you live

The two busiest hours in winter, 14:00 to 16:00 UTC:

| Where | Local time |
| --- | --- |
| New York | 09:00 to 11:00 |
| London | 14:00 to 16:00 |
| Lagos | 15:00 to 17:00 |
| Johannesburg | 16:00 to 18:00 |
| Dubai | 18:00 to 20:00 |
| India | 19:30 to 21:30 |
| Singapore, Manila | 22:00 to midnight |
| Sydney | 01:00 to 03:00 |

From 14 March 2027, when US clocks change, the peak comes an hour earlier in UTC.

## Busy hours move more, weekends less

In winter the typical weekday hour from 15:00 UTC had a range of 1.44% from high to
low. At 21:00 it was 0.60%. Over the whole year the median weekday hour moved 0.57% on
$46 million, and the median weekend hour 0.31% on $25 million.

The winter hour from 15:00 alone covers more than half of what the median winter
Saturday covers all day, 2.5%.

![Fifteen-minute bitcoin chart on Binance for all of 8 December 2026. The price moves between about $46,500 and $48,200 until the afternoon. An arrow marks the New York open at 14:30 UTC, where it drops from about $47,500 to $46,200 by 16:00, then climbs back to about $47,800 by the evening.](./one-weekday.png "A typical winter Tuesday. Bitcoin fell about $1,350 in the two hours after the New York open, and was back where it started by 18:15 UTC.")

For a short trade, the hours around the New York open have the most of both movement
and volume. A limit order that waits for its price hardly cares about the hour: it is
there when the price is.

## When Axion's calls arrive

If you follow signals, the useful question is when to be reachable. Of the 442 Axion
calls that closed between 23 September and 21 December 2026, 129 were posted between
14:00 and 18:00 UTC. That is 29% of them in a sixth of the day. 348 came on a weekday.

Calls do come at night: 78 were posted between midnight and 09:00 UTC. 64 of those
went in at market. If you wake up to one, start with [what is left of a call you see
an hour late](/an-hour-late-to-a-crypto-signal/).
