/** Candles from Binance's public market data: no account, no key. */

export interface Candle {
  /** Open time, milliseconds since 1970, UTC. */
  t: number;
  o: number;
  h: number;
  l: number;
  c: number;
}

export async function candles(
  symbol: string,
  interval: string,
  from: Date,
  to: Date,
): Promise<{ candles: Candle[]; url: string }> {
  const url = `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&startTime=${from.getTime()}&endTime=${to.getTime() - 1}&limit=1000`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Binance answered ${response.status} for ${url}`);
  const raw = (await response.json()) as [number, string, string, string, string][];
  if (raw.length < 2) throw new Error("Fewer than two candles in that window. Check the symbol, interval and times.");
  return { candles: raw.map(([t, o, h, l, c]) => ({ t, o: +o, h: +h, l: +l, c: +c })), url };
}
