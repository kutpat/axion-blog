---
title: "Do altcoins follow bitcoin? 152 coins over 90 days"
description: "How often altcoins moved with bitcoin on its big days and its quiet ones, which coins followed it least, and what that does to a list of open longs."
date: 2026-12-22T21:05:00Z
author: axion-team
category: guide
tags: [altcoins, bitcoin, risk-management]
cover: ./cover.png
coverAlt: Hourly bitcoin chart on Binance from 13 to 15 November 2026, falling from about $71,000 to a low near $62,000 early on 15 November
sources:
  - title: "Bybit: the kline endpoint used for the hourly candles of all 152 coins and bitcoin"
    url: https://bybit-exchange.github.io/docs/v5/market/kline
    read: 2026-12-22
  - title: Bybit SOLUSDT perpetual hourly candles, 14 November 2026 (change the symbol for the other coins)
    url: https://api.bybit.com/v5/market/kline?category=linear&symbol=SOLUSDT&interval=60&start=1794614400000&end=1794697200000&limit=1000
    read: 2026-12-22
  - title: "Axion: the public ledger, the calls and their coins (CSV)"
    url: https://axioncrypto.net/performance/ledger.csv?window_days=120
    read: 2026-12-22
  - title: "Axion transparency repository: when each call was posted"
    url: https://github.com/kutpat/axion-transparency
    read: 2026-12-22
  - title: "CoinGecko: market value of Hyperliquid, Zcash and Cardano"
    url: https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&ids=hyperliquid,zcash,cardano
    read: 2026-12-22
  - title: Binance BTCUSDT hourly candles, 13 to 15 November 2026 (the cover)
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1h&startTime=1794528000000&endTime=1794743999999&limit=1000
    read: 2026-12-22
  - title: Binance SOLUSDT hourly candles, 13 to 15 November 2026
    url: https://api.binance.com/api/v3/klines?symbol=SOLUSDT&interval=1h&startTime=1794528000000&endTime=1794743999999&limit=1000
    read: 2026-12-22
---

On 14 November bitcoin fell 6.1%. We followed 152 altcoins from Axion's recent calls
for 90 days, and 147 of them fell with it that day. The median one lost 10.9%. Solana
lost 10.1%, XRP 9.6% and Cardano 12.4%.

![Hourly Solana chart on Binance from 13 to 15 November 2026. The price falls from about $82 to a low near $67 early on 15 November, in steps that match the bitcoin chart at the top of this post.](./solana-same-day.png "Solana over the same hours as the bitcoin chart at the top of the page. The steps down come at the same times.")

Most days are less tidy than that. But on each of the 13 days when bitcoin fell more
than 3%, at least 60% of the altcoins fell too.

## They follow on the days bitcoin moves

We took every coin in the calls that closed between 23 September and 21 December 2026
and compared each one's day with bitcoin's. Left out are the perpetuals on shares and
gold, and seven coins without a full 90 days of prices on Bybit. Days run from 00:00
to 24:00 UTC.

| Bitcoin that day | Days | Coins that fell | Median move |
| --- | ---: | ---: | ---: |
| Fell over 3% | 13 | 84% | -4.5% |
| Fell 1% to 3% | 16 | 82% | -3.3% |
| Within 1% | 41 | 47% | +0.2% |
| Rose 1% to 3% | 17 | 33% | +1.1% |
| Rose over 3% | 3 | 19% | +3.0% |

The last two columns pool every coin on every day in the row. On the 29 days bitcoin
fell more than 1%, more than four in five went down with it.

The 41 quiet days look like a coin toss, and that average hides something. On 27 of
them at least 65% of the coins still went the same way as each other. Bitcoin barely
moved and the altcoins still moved as a group.

There were only three days with a rise above 3%, so read the last row lightly.

## Some coins follow far more closely than others

Correlation puts a number on it. At 1, two prices move in step every day; at 0, one
says nothing about the other. The median coin was at 0.54 against bitcoin.

| Coin | Correlation with bitcoin |
| --- | ---: |
| BNB | 0.89 |
| Ether | 0.88 |
| XRP | 0.84 |
| Solana | 0.84 |
| Cardano | 0.72 |
| Hyperliquid (HYPE) | 0.48 |
| Zcash | 0.23 |

Size alone does not decide it: Hyperliquid and Zcash are both worth more than Cardano.
31 of the 152 were below 0.3. A low number is not protection, though: Zcash still lost
7.5% on 14 November.

## Ten altcoin longs are not ten trades

At a typical moment between 7 October and 7 December at least 36 Axion calls were open
or waiting for their entry, most of them on altcoins. That is a list to choose from.
Each has its own chart and its own stop, but they are not 36 separate bets.

Say you risk 1% of your account on each of five altcoin longs. On a quiet day they can
go different ways. On a day bitcoin drops 6%, several stops can be hit within the same
few hours, and the loss you planned as 1% arrives as 3%, 4% or 5%.

The fix is to set a limit for the group. If 3% is the most you accept losing in a day,
five altcoin longs get 0.6% each. Three at 1% add up to the same limit.
