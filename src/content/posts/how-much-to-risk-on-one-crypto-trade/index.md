---
title: How much to risk on one crypto trade
description: What bitcoin's 14% fall on 4 December 2026 did to a 10x long, and how to size a trade from its stop when it has one entry or two.
date: 2026-12-05T21:00:00Z
author: axion-team
category: guide
tags: [risk-management, position-sizing, leverage]
cover: ./cover.png
coverAlt: Bitcoin's price on Binance from 20:00 to midnight UTC on 4 December 2026, falling from a high of $48,980 at 20:35 to a low of $42,000 at 23:05
sources:
  - title: Binance BTCUSDT hourly candles, 2 to 4 December 2026
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1h&startTime=1796169600000&limit=72
    read: 2026-12-05
  - title: Binance ETHUSDT hourly candles, 2 to 4 December 2026
    url: https://api.binance.com/api/v3/klines?symbol=ETHUSDT&interval=1h&startTime=1796169600000&limit=72
    read: 2026-12-05
  - title: Binance SOLUSDT hourly candles, 2 to 4 December 2026
    url: https://api.binance.com/api/v3/klines?symbol=SOLUSDT&interval=1h&startTime=1796169600000&limit=72
    read: 2026-12-05
  - title: Binance BTCUSDT one-minute candles, 23:00 to 23:59 UTC on 4 December 2026
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=1m&startTime=1796425200000&limit=60
    read: 2026-12-05
  - title: Binance BTCUSDT five-minute candles, 20:00 to midnight UTC on 4 December 2026 (the cover chart)
    url: https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=5m&startTime=1796414400000&endTime=1796428799999&limit=1000
    read: 2026-12-06
  - title: "CoinDesk, 5 December 2026: Bitcoin rebounds to $44,600 as OpenAI, Anthropic downplay encryption threat"
    url: https://www.coindesk.com/markets/2026/12/05/bitcoin-rebounds-to-usd44-600-as-openai-anthropic-downplay-encryption-threat
    read: 2026-12-05
  - title: "Binance: Leverage and Margin of USDⓈ-M Futures"
    url: https://www.binance.com/en/support/faq/detail/360033162192
    read: 2026-12-05
  - title: "Binance: What Is Stop Order?"
    url: https://www.binance.com/en/support/faq/detail/360036351051
    read: 2026-12-05
  - title: Axion position-size tool
    url: https://axioncrypto.net/tools/position-size
    read: 2026-12-05
  - title: "Axion lesson: Risk management"
    url: https://axioncrypto.net/learn/risk-management
    read: 2026-12-05
---

Between 20:00 and midnight UTC on Friday 4 December 2026, bitcoin fell from a
high of $48,980 to a low of $42,000 on Binance's BTC/USDT market, about 14% in
four hours. Ether fell 16% over the same four hours and Solana 17%. The next
afternoon CoinDesk, citing CoinGlass data, put the positions liquidated across
exchanges over the previous 24 hours at more than $4.48 billion, about $3.66
billion of them longs.

Whether a trader lost the amount they planned that night or all of their
margin was decided when they sized the trade.

## Size from the stop

Start with how much of the account you accept losing if the trade fails, then
let the stop decide how big the position is.

Say you have a $10,000 account and accept losing 1% of it, $100, on one trade.
You buy bitcoin at $50,000 with the stop at $47,500, 5% below. The position is
$100 divided by 5%: $2,000 of bitcoin. If the stop is hit, you lose $100 plus
fees, and more if the stop fills badly. Put the stop 10% below instead and the position halves to $1,000, while
the planned loss at the stop stays $100. Axion's free
[position-size tool](https://axioncrypto.net/tools/position-size) does this
sum.

Leverage does not change that sum as long as the liquidation price is further
away than the stop. At 10x, the same $2,000 position ties up $200 of margin
instead of $2,000 and, on isolated margin, is not liquidated until the fall
nears 10%, well past the 5% stop. With enough leverage the liquidation price
moves inside the stop, and the exchange closes the trade before the stop can.
The position-size tool warns when the figures reach that point.

![Axion's position-size tool with an entry of 50,000, a stop of 47,500 and 10x leverage. It shows 100 USDT at risk, which is 1% of a 10,000 USDT account, a position of 0.04 units costing 2,000 USDT, and 200 USDT of margin.](./position-size-tool.png "The same example in Axion's free position-size tool: 100 USDT at risk, 0.04 bitcoin for 2,000 USDT, and 200 USDT of margin at 10x.")

## What 4 December did to a 10x long

Now size by leverage instead. The same $10,000 account puts $1,000 of
isolated margin into a 10x long, a $10,000 position. With the same 5% stop it
loses $500, five times the $100. Without a stop, a 10% fall is $1,000, all of
the margin, and the exchange does not wait until it is gone: Binance
liquidates once what is left falls to the maintenance margin.

A 10x long opened near Friday evening's high would have been liquidated
before the fall reached 10%. Bitcoin fell 14%; ether and Solana fell further. At 20x the
margin runs out before a 5% fall. Between 23:00 and midnight alone bitcoin
went from $46,019 to a low of $42,000, almost 9%, so a 20x long opened at 23:00 would
have been liquidated inside the hour.

![Five-minute bitcoin chart on Binance from 20:00 to midnight UTC on 4 December 2026. An arrow marks a long bought at the 20:35 high of $48,980. Dashed red lines mark where it is liquidated at 20x, $46,718, and at 10x, $44,259. The price falls through both to a low of $42,000 at 23:05.](./liquidations-on-4-december.png "Where a long bought at Friday's high would have been liquidated: at 20x around 22:45 UTC, at 10x around 23:05. Isolated margin at Binance's lowest maintenance rate, before fees.")

A trade sized from the stop would have lost its planned $100, plus whatever
the stop gave up in the fill. A stop-market order becomes a market order when
the stop price is reached, and in the worst minute of that hour, at 23:10 UTC,
bitcoin traded between $44,738 and $42,975. In a minute like that a fill can
land well below the stop.

## What a run of losses costs

A strategy that wins half its trades has about an 81% chance of five or more
losses in a row somewhere in a hundred trades, and about a 4% chance of ten or
more. This is
what those runs cost at different risk sizes, each loss taking the same share
of what is left.

| Risk per trade | 5 losses in a row | 10 losses in a row | Gain needed after 10 |
| --- | --- | --- | --- |
| 0.5% | -2.5% | -4.9% | +5.1% |
| 1% | -4.9% | -9.6% | +10.6% |
| 2% | -9.6% | -18.3% | +22.4% |
| 5% | -22.6% | -40.1% | +67.0% |
| 10% | -41.0% | -65.1% | +186.8% |

At 1%, ten losses in a row cost 9.6%, and winning it back takes 10.6%. At
10%, they cost 65% and what is left has to nearly triple.

Axion's free [risk management lesson](https://axioncrypto.net/learn/risk-management)
sets one hard rule: "never risk more than 5% of your account on a single
trade." The position-size tool starts at 1%.

## When a call has two entries

Many calls in Axion's signals channel announce a second level to add at if
the price moves against the entry: below it on a long,
above it on a short. Size only the first entry and let the second fill, and
the stop takes more than you planned.

Take the trade above, 0.04 BTC bought at $50,000 with $100 at risk to the
$47,500 stop. If the plan adds another 0.04 BTC at $48,500 and that fills, the
second part loses $40 more at the stop: $140 in all, 40% more than the $100.

Sized as one plan, the planned loss stays at $100. With the same amount of bitcoin at
$50,000 and at $48,500, the average entry is $49,250, $1,750 above the stop,
so the whole plan is $100 divided by $1,750: 0.057 BTC, about 0.0286 at each
level. If both fill and the stop is hit, the loss is about $100. If only the first
fills, it is about $71. Members get the same calculator under the calls in
the member area, filled in with each call's whole entry plan.
