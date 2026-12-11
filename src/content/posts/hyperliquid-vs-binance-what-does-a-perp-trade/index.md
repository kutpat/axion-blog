---
title: "Hyperliquid vs. Binance: what does a perp trade cost?"
description: "We priced one real Axion call on both exchanges. Hyperliquid's fees were lower, but funding made the same bitcoin short cheaper on Binance."
date: 2026-12-10T16:00:00Z
author: axion-team
category: guide
tags: [perpetuals, trading-fees, funding]
cover: ./cover.png
coverAlt: Hourly bitcoin chart on Binance from 23 to 25 November 2026, with an Axion short marked where it opened at 23:08 UTC, its stop at $64,600 above, and its second target at $58,042.60 below, which the price reached on 25 November
sources:
  - title: "Hyperliquid: trading fees, tiers and staking discounts"
    url: https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees
    read: 2026-12-11
  - title: "Binance: USDⓈ-M futures fee rates"
    url: https://www.binance.com/en/fee/futureFee
    read: 2026-12-11
  - title: "Binance: futures fee structure, maker and taker, and the BNB discount"
    url: https://www.binance.com/en/support/faq/detail/360033544231
    read: 2026-12-11
  - title: "Hyperliquid: funding"
    url: https://hyperliquid.gitbook.io/hyperliquid-docs/trading/funding
    read: 2026-12-11
  - title: "Binance: futures funding rates"
    url: https://www.binance.com/en/support/faq/detail/360033525031
    read: 2026-12-11
  - title: "Axion: the bitcoin short of 23 November 2026, AXN-2026-11-23-00835"
    url: https://axioncrypto.net/performance/AXN-2026-11-23-00835
    read: 2026-12-11
  - title: "Axion: fees and execution assumptions on the public ledger"
    url: https://axioncrypto.net/performance
    read: 2026-12-11
  - title: Binance BTCUSDT perpetual funding, 23 to 25 November 2026
    url: https://fapi.binance.com/fapi/v1/fundingRate?symbol=BTCUSDT&startTime=1795475280000&endTime=1795614360000&limit=1000
    read: 2026-12-11
  - title: "Hyperliquid API, historical funding rates (fundingHistory for BTC, 24 to 25 November 2026)"
    url: https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/info-endpoint/perpetuals
    read: 2026-12-11
  - title: Binance BTCUSDT perpetual five-minute candles while the short was open
    url: https://fapi.binance.com/fapi/v1/klines?symbol=BTCUSDT&interval=5m&startTime=1795475280000&endTime=1795614360000&limit=1500
    read: 2026-12-11
  - title: Binance BTCUSDT hourly candles, 23 to 25 November 2026 (the cover chart)
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1h&startTime=1795456800000&endTime=1795629599999&limit=1000
    read: 2026-12-11
---

On 23 November at 23:08 UTC, Triggerxbt [posted a short on bitcoin](https://axioncrypto.net/performance/AXN-2026-11-23-00835)
in Axion's signals: in at market, a stop at $64,600 and three targets below.
Axion's record puts the fill at $61,365.80, and the price reached the second
target, $58,042.60, at 13:46 UTC on 25 November. A $10,000 position on that
call paid lower fees on Hyperliquid than on Binance, and still cost more there
because of funding.

## What the exchanges charge

| Fee | Hyperliquid | Binance |
| --- | ---: | ---: |
| Maker | 0.015% | 0.020% |
| Taker | 0.045% | 0.050% |

These are the rates at the lowest volume tier, read on 11 December 2026.
Binance takes 10% off when the fee is paid in BNB held in the futures account,
which makes it 0.018% and 0.045%: the taker fee level with Hyperliquid's.
Hyperliquid has a discount of its own, 5% to 40% off for staking its HYPE
token. Both charge a percentage of the position's value, so putting up less
collateral does not make the same position cheaper to trade.

Taker orders trade against orders already in the book. A maker order rests in
the book until someone trades against it, and pays the lower rate. Even a limit
order counts as a taker if it fills at once.

## What the call cost

Axion's record measures the call from its market entry to the second target,
and so do these sums. Going in at market is a taker fill; coming out at a
target means an order resting in the book, a maker fill. The call also gave a
level to add at, $62,600, but the price never got there, so the position kept
its first size.

| $10,000 short | Hyperliquid | Binance |
| --- | ---: | ---: |
| Fees | $5.92 | $6.89 |
| Funding while open | paid $1.01 | received $2.49 |
| Cost of the trade | $6.93 | $4.40 |

On fees alone Hyperliquid was about $1 cheaper. Paying Binance's fee in BNB
brings its fees to $6.20 and the whole trade to $3.71, so the fee gap shrinks
to 28 cents. Funding ran the other way.
When the funding rate is positive, longs pay shorts, and when it is negative,
shorts pay longs. Binance settles every eight hours by default, though some
contracts settle more often, and all five of its settlements while this short
was open were positive, so the short collected $2.49. Hyperliquid settles every
hour. Its 38 payments over the same stretch added up to slightly negative, and
the short paid about $1.

## The fill matters too

Axion's [public ledger](https://axioncrypto.net/performance) reports each call
before costs, because fees, funding and slippage depend on your exchange and
your size. Next to that, it shows the same call after estimated fees and
slippage, at rates it publishes: 0.055% for a taker fill, 0.02% for a maker
fill and 0.02% of slippage on a market entry. On $10,000 that assumed slippage
alone is $2, about twice the fee gap between these two exchanges. An exchange
that fills a market order closer to the price can save you more than one with
a lower fee.
