---
title: "Hyperliquid vs. Binance: what does a perp trade cost?"
description: "Compare the fees on a $10,000 perpetual trade and see how a worse fill or a funding payment can flip a $1 difference."
date: 2026-12-10T16:00:00Z
author: axion-team
category: guide
tags: [perpetuals, trading-fees, funding]
sources:
  - title: "Hyperliquid: perpetual trading fees"
    url: https://hyperliquid.gitbook.io/hyperliquid-docs/trading/fees
    read: 2026-12-10
  - title: "Binance: futures fee structure and worked examples"
    url: https://www.binance.com/en/support/faq/detail/360033544231
    read: 2026-12-10
  - title: "Hyperliquid: funding"
    url: https://hyperliquid.gitbook.io/hyperliquid-docs/trading/funding
    read: 2026-12-10
  - title: "Binance: futures funding rates"
    url: https://www.binance.com/en/support/faq/detail/360033525031
    read: 2026-12-10
---

On a $10,000 perpetual trade, opening and closing at market costs $9 at Hyperliquid's base rate and $10 at the regular rate used in Binance's USDT futures example. That $1 gap is the answer to the fee question that started this comparison: how much cheaper is Hyperliquid on the same trade? A slightly worse fill can cost more than the saving.

## What the exchange charges

| Fee | Hyperliquid base | Binance USDT example |
| --- | ---: | ---: |
| Maker, per fill | 0.015% | 0.020% |
| Taker, per fill | 0.045% | 0.050% |
| Taker, in and out at $10,000 | $9 | $10 |

Rates checked on 10 December 2026. The example uses $10,000 of position value on each fill and leaves out discounts and promotions. The fee is calculated on the position value, so putting up less collateral does not make the same position cheaper to trade. Maker orders rest in the book until matched. Taker orders trade against orders already there. A limit order can still be a taker if it fills immediately.

## What can flip the result

**The fill.** Say one venue gives you an entry 0.02% worse than the other on the same $10,000 long, and the exits match. That costs about $2 more on entry, enough to wipe out the $1 fee saving. The 0.02% is an example, not a measured difference between the venues.

**Funding.** A positive funding rate means longs pay shorts; a negative one reverses the payment. Hyperliquid settles funding hourly. Binance's default interval is eight hours, though it can vary by contract. If a $10,000 long pays 0.02% across the settlements it holds through on one venue and 0.01% on the other, that is $2 versus $1. Those are example totals for the same holding period, not live rates.

A comparison for the same contract size and holding period comes down to what each fill costs, what price each order gets and what funding is paid or received before the position closes.
