/**
 * The two pictures `pnpm shot` takes (docs/pictures.md).
 *
 * A chart: real Binance candles drawn by TradingView's own open-source chart
 * library (Lightweight Charts) in TradingView's dark colours, with the levels
 * and candles the post talks about marked the way a trader marks a chart:
 * dashed lines with their label at the price axis, arrows on candles. It is
 * drawn from data rather than screenshotted from tradingview.com, because a
 * screenshot can only show the last few days and its marks have to be placed
 * by hand, pixel by pixel. The small TradingView logo in the corner is the
 * library's attribution and stays.
 *
 * A page: a screenshot of a page on axioncrypto.net, with fields typed in,
 * cropped to the part that matters. Analytics are blocked while it is taken,
 * so taking pictures never adds visits to Axion's figures.
 */
import { join } from "node:path";
import type { Browser, Page } from "playwright";
import type { Candle } from "./binance.ts";

export const COLOUR = {
  red: "#F23645",
  green: "#089981",
  yellow: "#F6D72A",
  blue: "#2962FF",
  white: "#D1D4DC",
} as const;
export type Colour = keyof typeof COLOUR;

export interface ChartShot {
  symbol: string;
  interval: string;
  width: number;
  height: number;
  lines: { price: number; label: string; colour: Colour }[];
  marks: { at: "high" | "low" | Date; label: string; colour: Colour; side?: "above" | "below" }[];
}

const LIBRARY = join(
  process.cwd(),
  "node_modules",
  "lightweight-charts",
  "dist",
  "lightweight-charts.standalone.production.js",
);

const pair = (symbol: string) => symbol.replace(/(USDT|USDC|FDUSD|BTC|ETH)$/, "/$1");
const day = (t: number) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(t);
export const money = (value: number) =>
  `$${value.toLocaleString("en-US", { maximumFractionDigits: value >= 1000 ? 0 : value >= 1 ? 2 : 6 })}`;

/** The candle a mark points at, and which side of it the arrow goes. */
function target(mark: ChartShot["marks"][number], data: Candle[]): { candle: Candle; above: boolean } {
  if (mark.at === "high") return { candle: data.reduce((a, b) => (b.h > a.h ? b : a)), above: mark.side !== "below" };
  if (mark.at === "low") return { candle: data.reduce((a, b) => (b.l < a.l ? b : a)), above: mark.side === "above" };
  const at = mark.at.getTime();
  const candle = [...data].reverse().find((c) => c.t <= at);
  if (!candle) throw new Error(`No candle at ${mark.at.toISOString()}: it is before the chart starts.`);
  return { candle, above: mark.side !== "below" };
}

export async function shootChart(browser: Browser, spec: ChartShot, data: Candle[]): Promise<Buffer> {
  const page = await browser.newPage({
    viewport: { width: spec.width, height: spec.height },
    deviceScaleFactor: 3,
    colorScheme: "dark",
  });
  try {
    await page.setContent(`<!doctype html><meta charset="utf-8">
<style>
  html, body { margin: 0; background: #131722; }
  #shot { position: relative; width: ${spec.width}px; height: ${spec.height}px; }
  #chart { position: absolute; inset: 0; }
  #legend { position: absolute; left: 12px; top: 8px; z-index: 5; pointer-events: none;
    font: 15px/1.45 -apple-system, BlinkMacSystemFont, "Trebuchet MS", Roboto, Ubuntu, sans-serif; color: #D1D4DC; }
  #legend span { color: #8A8F9C; }
</style>
<div id="shot"><div id="chart"></div><div id="legend"></div></div>`);
    await page.addScriptTag({ path: LIBRARY });

    const marks = spec.marks.map((mark) => {
      const { candle, above } = target(mark, data);
      return { time: candle.t / 1000, above, colour: COLOUR[mark.colour], text: mark.label };
    });
    const top = Math.max(...data.map((c) => c.h));
    const precision = top >= 1000 ? 0 : top >= 1 ? 2 : 6;

    await page.evaluate(
      ({ candles, lines, marks, legend, precision }) => {
        // biome-ignore lint/suspicious/noExplicitAny: the library's global, loaded by the script tag above.
        const L = (window as any).LightweightCharts;
        const el = document.getElementById("chart") as HTMLElement;
        const chart = L.createChart(el, {
          width: el.clientWidth,
          height: el.clientHeight,
          layout: {
            background: { type: "solid", color: "#131722" },
            textColor: "#B2B5BE",
            fontSize: 15,
            fontFamily: '-apple-system, BlinkMacSystemFont, "Trebuchet MS", Roboto, Ubuntu, sans-serif',
            attributionLogo: true,
          },
          grid: { vertLines: { color: "rgba(42,46,57,0.55)" }, horzLines: { color: "rgba(42,46,57,0.55)" } },
          rightPriceScale: { borderColor: "#2A2E39", scaleMargins: { top: 0.18, bottom: 0.1 } },
          timeScale: { borderColor: "#2A2E39", timeVisible: true, secondsVisible: false },
          crosshair: { vertLine: { visible: false }, horzLine: { visible: false } },
          handleScroll: false,
          handleScale: false,
        });
        const prices = lines.map((line: { price: number }) => line.price);
        const series = chart.addSeries(L.CandlestickSeries, {
          upColor: "#089981",
          downColor: "#F23645",
          wickUpColor: "#089981",
          wickDownColor: "#F23645",
          borderVisible: false,
          lastValueVisible: false,
          priceLineVisible: false,
          priceFormat: { type: "price", precision, minMove: 10 ** -precision },
          // Keep every marked level on the chart, even one the candles never reach.
          autoscaleInfoProvider: (original: () => { priceRange: { minValue: number; maxValue: number } } | null) => {
            const range = original();
            if (!range || prices.length === 0) return range;
            return {
              ...range,
              priceRange: {
                minValue: Math.min(range.priceRange.minValue, ...prices),
                maxValue: Math.max(range.priceRange.maxValue, ...prices),
              },
            };
          },
        });
        // Empty bars after the last candle, as many as the widest line label
        // needs, so the labels sit beside the price action and never on it.
        const measure = document.createElement("canvas").getContext("2d") as CanvasRenderingContext2D;
        measure.font = '15px -apple-system, BlinkMacSystemFont, "Trebuchet MS", Roboto, Ubuntu, sans-serif';
        const label = Math.max(
          0,
          ...lines.map((line: { label: string }) => measure.measureText(line.label).width + 24),
        );
        const plot = el.clientWidth - 72;
        const empty = label > 0 ? Math.ceil((label * candles.length) / Math.max(1, plot - label)) + 1 : 2;
        series.setData(
          candles.map((c: { t: number; o: number; h: number; l: number; c: number }) => ({
            time: c.t / 1000,
            open: c.o,
            high: c.h,
            low: c.l,
            close: c.c,
          })),
        );
        for (const line of lines) {
          series.createPriceLine({
            price: line.price,
            color: line.colour,
            lineWidth: 2,
            lineStyle: 2,
            axisLabelVisible: true,
            title: line.label,
          });
        }
        L.createSeriesMarkers(
          series,
          marks
            .map((mark: { time: number; above: boolean; colour: string; text: string }) => ({
              time: mark.time,
              position: mark.above ? "aboveBar" : "belowBar",
              shape: mark.above ? "arrowDown" : "arrowUp",
              color: mark.colour,
              text: mark.text,
              size: 1.4,
            }))
            .sort((a: { time: number }, b: { time: number }) => a.time - b.time),
        );
        chart.timeScale().setVisibleLogicalRange({ from: -3, to: candles.length - 0.4 + empty });
        const box = document.getElementById("legend") as HTMLElement;
        box.innerHTML = legend;
      },
      {
        candles: data,
        lines: spec.lines.map((line) => ({ ...line, colour: COLOUR[line.colour] })),
        marks,
        precision,
        legend: `${pair(spec.symbol)} · ${spec.interval} · Binance<br><span>${day(data[0]?.t ?? 0)}, times in UTC</span>`,
      },
    );
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    return await page.locator("#shot").screenshot();
  } finally {
    await page.close();
  }
}

export interface PageShot {
  url: string;
  width: number;
  fill: Record<string, string>;
  click: string[];
  hide: string[];
  from?: string;
  to?: string;
  wait: number;
}

/**
 * Where to crop and what to click: any Playwright selector, so plain CSS, or
 * `text="Entry"` for the element whose whole text is "Entry", or
 * `text=At risk` for the first one containing those words.
 */
const find = (page: Page, where: string) => page.locator(where).first();

async function box(page: Page, where: string): Promise<{ x: number; y: number; w: number; h: number }> {
  const element = find(page, where);
  if ((await element.count()) === 0) throw new Error(`Nothing on the page matches "${where}".`);
  return element.evaluate((node) => {
    const r = node.getBoundingClientRect();
    return { x: r.left + window.scrollX, y: r.top + window.scrollY, w: r.width, h: r.height };
  });
}

export async function shootPage(browser: Browser, spec: PageShot): Promise<Buffer> {
  const host = new URL(spec.url).host;
  const context = await browser.newContext({
    viewport: { width: spec.width, height: 900 },
    deviceScaleFactor: 3,
    colorScheme: "dark",
  });
  try {
    // Only the page's own host: no analytics, no third parties.
    await context.route("**/*", (route) =>
      new URL(route.request().url()).host === host ? route.continue() : route.abort(),
    );
    const page = await context.newPage();
    await page.goto(spec.url, { waitUntil: "networkidle" });
    // Fields by the label a reader sees next to them.
    for (const [label, value] of Object.entries(spec.fill)) {
      const field = page.getByLabel(label, { exact: true }).first();
      if ((await field.count()) === 0) throw new Error(`No field labelled "${label}" on ${spec.url}.`);
      await field.fill(value);
    }
    for (const where of spec.click) await find(page, where).click();
    if (spec.hide.length > 0) {
      await page.addStyleTag({ content: `${spec.hide.join(", ")} { visibility: hidden !important; }` });
    }
    await page.waitForTimeout(spec.wait);
    await page.evaluate(() => window.scrollTo(0, 0));

    if (!spec.from && !spec.to) return await page.screenshot();
    const first = await box(page, spec.from ?? spec.to ?? "body");
    const last = await box(page, spec.to ?? spec.from ?? "body");
    const pad = 16;
    const x = Math.max(0, Math.min(first.x, last.x) - pad);
    const y = Math.max(0, Math.min(first.y, last.y) - pad);
    const right = Math.min(spec.width, Math.max(first.x + first.w, last.x + last.w) + pad);
    const bottom = Math.max(first.y + first.h, last.y + last.h) + pad;
    return await page.screenshot({ fullPage: true, clip: { x, y, width: right - x, height: bottom - y } });
  } finally {
    await context.close();
  }
}
