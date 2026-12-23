---
title: "Does crypto trade on Christmas? What bitcoin did since 2017"
description: "Crypto trades through Christmas while the stock exchanges close. Bitcoin's range and volume on every 25 December since 2017, and what expires that morning."
date: 2026-12-23T12:13:00Z
author: axion-team
category: news
tags: [bitcoin, market-hours, volatility]
cover: ./cover.png
coverAlt: Two-hour bitcoin chart on Binance from 21 to 28 December 2025, with Christmas Day marked, when the price stayed between about $86,900 and $88,600
sources:
  - title: Binance BTCUSDT daily candles, 25 November to 25 December 2025 (change the dates for the other years)
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1d&startTime=1764028800000&endTime=1766707199999&limit=1000
    read: 2026-12-22
  - title: Binance BTCUSDT hourly candles, 24 to 26 December 2025
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1h&startTime=1766534400000&endTime=1766793599999&limit=1000
    read: 2026-12-22
  - title: Binance BTCUSDT hourly candles, 25 December 2020 (one hour is missing)
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1h&startTime=1608854400000&endTime=1608940799999&limit=1000
    read: 2026-12-22
  - title: Binance BTCUSDT two-hour candles, 21 to 28 December 2025 (the cover)
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=2h&startTime=1766275200000&endTime=1766966399999&limit=1000
    read: 2026-12-22
  - title: "NYSE: holidays and trading hours"
    url: https://www.nyse.com/trade/hours-calendars
    read: 2026-12-22
  - title: "Nasdaq: Christmas and New Year holiday schedule, 15 December 2026"
    url: https://www.nasdaqtrader.com/TraderNews.aspx?id=ETA2026-79
    read: 2026-12-22
  - title: "Deribit: open interest of every listed bitcoin option"
    url: https://www.deribit.com/api/v2/public/get_book_summary_by_currency?currency=BTC&kind=option
    read: 2026-12-23
  - title: "Deribit: the contract that expired at 08:00 UTC on 25 December 2020"
    url: https://history.deribit.com/api/v2/public/get_instrument?instrument_name=BTC-25DEC20
    read: 2026-12-22
  - title: Binance BTCUSDT perpetual funding, 25 December 2025
    url: https://fapi.binance.com/fapi/v1/fundingRate?symbol=BTCUSDT&startTime=1766620800000&endTime=1766707199999
    read: 2026-12-22
  - title: "Axion: the public ledger, every closed call with its entry and stop (CSV)"
    url: https://axioncrypto.net/performance/ledger.csv?window_days=120
    read: 2026-12-22
  - title: "Axion transparency repository: each call's targets, and how its stop works"
    url: https://github.com/kutpat/axion-transparency
    read: 2026-12-22
---

Crypto trades on Christmas Day. Binance has a bitcoin price for every hour of 25
December in each year since 2017, apart from one hour in 2020. The stock exchanges
around it do close, and since 2021 bitcoin itself has gone quiet.

## What closes, and when

The New York Stock Exchange shuts early on Thursday 24 December, at 13:00 New York
time (18:00 UTC), and stays shut on Friday 25 December. It closes again on Friday 1
January. Nasdaq keeps the same holidays, and stock trading there resumes at 21:00 New
York time on Sunday 27 December.

Crypto exchanges have no such calendar, and funding is charged as usual. On Christmas
Day 2025 Binance's bitcoin perpetual settled it at 00:00, 08:00 and 16:00 UTC, like on
any other day.

## Christmas Day has been quiet since 2021

| 25 December | High to low | Volume |
| --- | ---: | ---: |
| 2017 | 11.8% | 135% |
| 2018 | 9.3% | 122% |
| 2019 | 2.0% | 56% |
| 2020 | 5.7% | 133% |
| 2021 | 2.0% | 49% |
| 2022 | 0.8% | 59% |
| 2023 | 2.5% | 82% |
| 2024 | 2.0% | 44% |
| 2025 | 1.9% | 38% |

High to low is the day's range as a share of its opening price. Volume is the dollar
value traded in Binance's BTC/USDT market, with 100% being the median of the 30 days
before.

In 2017, 2018 and 2020 more was traded on Christmas Day than on a normal day. That has
not happened since. 2023 came closest, with 82% of the usual volume and a range of
2.5% against a usual 2.8%. In 2025 the volume was little more than a third of normal.

The quiet can end quickly. In 2025 the single hour from 02:00 UTC on 26 December had a
range of 2.3%, wider than the whole of Christmas Day.

![Hourly bitcoin chart on Binance from 24 to 26 December 2025. Christmas Day stays between about $86,900 and $88,600. At 02:00 UTC on 26 December one candle jumps from about $87,400 to $89,400, and by that afternoon the price is back near $87,000.](./christmas-2025.png "Christmas 2025 in hourly candles. The first big move came at 02:00 UTC on the 26th, and it was gone the same day.")

## The biggest options expiry lands on Christmas morning

Bitcoin options covering about 195,800 BTC expire on Deribit at 08:00 UTC on Friday 25
December. That was the count at 12:12 UTC on 23 December: 40% of all the bitcoin
options open there, more than on any other date, and worth about $9.3 billion at
Deribit's index price of $47,285.

The year-end expiry last fell on Christmas Day in 2020. Bitcoin had a range of 5.7%
that day on a third more volume than usual. It was also in the middle of a rally: from
the open on 24 December 2020 to the close on 1 January 2021 it rose 26%. One year is
not a pattern. The useful part is the time: 08:00 UTC.

## What a quiet day does to an open call

44 of the bitcoin calls in Axion's signals that closed between 23 September and 21
December 2026 were posted with a stop. The median stop sat 1.6% from the entry. The
nearest target, on the 38 of them that had one, sat 3.6% away.

On four of the last five Christmas Days bitcoin never got as far as 1.4% from its
price at midnight UTC. A call opened then, with those distances, would have reached
neither level. If yours goes nowhere on the 25th, the market is doing the same.

So look at any open call before the 24th, and read how its stop works. 26 of those 44
count only when a candle closes past the level. A resting order at the same price
fires on the first touch, but it works while you are at dinner. A price alert only
works if you leave the table.
