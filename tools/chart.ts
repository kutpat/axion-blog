/**
 * A real price chart from Binance's public market data, in the blog's style.
 *
 *   pnpm chart --symbol BTCUSDT --interval 5m \
 *     --from 2026-12-04T20:00Z --to 2026-12-05T00:00Z \
 *     --out src/content/posts/<slug>/cover.png
 *
 * Draws every candle's range as a thin line and the closes as one line, marks
 * the highest high and the lowest low with labelled plates, and states the
 * move between them. The title and source sit above and below the chart,
 * never over the price action (the rule the lesson charts were built on).
 * The data is real and the source line says where it came from; add the same
 * URL the tool prints to the post's `sources`.
 */
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import satori from "satori";
import sharp from "sharp";

const args = process.argv.slice(2);
const arg = (name: string, fallback?: string) => {
  const i = args.indexOf(`--${name}`);
  const value = i >= 0 ? args[i + 1] : fallback;
  if (value === undefined) {
    console.error(
      `Missing --${name}. Example: pnpm chart --symbol BTCUSDT --interval 5m --from 2026-12-04T20:00Z --to 2026-12-05T00:00Z --out src/content/posts/<slug>/chart.png`,
    );
    process.exit(1);
  }
  return value;
};

const symbol = arg("symbol").toUpperCase();
const interval = arg("interval", "5m");
const from = new Date(arg("from"));
const to = new Date(arg("to"));
const out = arg("out");
if (Number.isNaN(from.getTime()) || Number.isNaN(to.getTime()) || to <= from) {
  console.error("--from and --to must be times like 2026-12-04T20:00Z, with --to after --from.");
  process.exit(1);
}

const url = `https://api.binance.com/api/v3/klines?symbol=${symbol}&interval=${interval}&startTime=${from.getTime()}&endTime=${to.getTime() - 1}&limit=1000`;
const response = await fetch(url);
if (!response.ok) {
  console.error(`Binance answered ${response.status} for ${url}`);
  process.exit(1);
}
const raw = (await response.json()) as [number, string, string, string, string][];
if (raw.length < 2) {
  console.error("Fewer than two candles in that window. Check the symbol, interval and times.");
  process.exit(1);
}
const candles = raw.map(([t, o, hi, lo, c]) => ({ t, o: +o, h: +hi, l: +lo, c: +c }));

const W = 1600;
const H = 900;
const plot = { left: 80, right: 1430, top: 230, bottom: 740 };
const high = candles.reduce((a, b) => (b.h > a.h ? b : a));
const low = candles.reduce((a, b) => (b.l < a.l ? b : a));
// Headroom above the high and below the low, where their labels go: nothing
// in the data is ever there, so a label can never cover the price action.
const pad = (high.h - low.l) * 0.14;
const max = high.h + pad;
const min = low.l - pad;
const x = (i: number) => plot.left + ((i + 0.5) / candles.length) * (plot.right - plot.left);
const y = (price: number) => plot.top + ((max - price) / (max - min)) * (plot.bottom - plot.top);

const falling = low.t > high.t;
const tone = falling ? "#FF5F5F" : "#35D07F";
const move = falling ? (low.l / high.h - 1) * 100 : (high.h / low.l - 1) * 100;

const money = (value: number) =>
  `$${value.toLocaleString("en-US", { maximumFractionDigits: value >= 100 ? 0 : 2, minimumFractionDigits: value >= 100 ? 0 : 2 })}`;
const clock = (t: number) => new Date(t).toISOString().slice(11, 16);
const day = (t: number) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(t);

// Round price levels for the right-hand axis: steps of 1, 2, 2.5 or 5 times a power of ten.
function niceStep(raw: number): number {
  const power = 10 ** Math.floor(Math.log10(raw));
  const f = raw / power;
  return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * power;
}
const step = niceStep((max - min) / 5);
const levels: number[] = [];
for (let level = Math.ceil(min / step) * step; level <= max; level += step) levels.push(level);
// A time label on each round hour, or at most six.
const hourly = candles.map((c, i) => ({ c, i })).filter(({ c }) => new Date(c.t).getUTCMinutes() === 0);
const ticks =
  hourly.length >= 2 && hourly.length <= 8
    ? hourly
    : candles.map((c, i) => ({ c, i })).filter((_, i, all) => i % Math.ceil(all.length / 6) === 0);

const closes = candles.map((c, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)} ${y(c.c).toFixed(1)}`).join(" ");
const area = `${closes} L${x(candles.length - 1).toFixed(1)} ${plot.bottom} L${x(0).toFixed(1)} ${plot.bottom} Z`;

type Node = { type: string; props: Record<string, unknown> };
const el = (
  type: string,
  style: Record<string, unknown>,
  children?: unknown,
  extra: Record<string, unknown> = {},
): Node => ({
  type,
  props: { style, children, ...extra },
});
const svgEl = (type: string, props: Record<string, unknown>): Node => ({ type, props });

const ROOT = process.cwd();
const [bold, regular, mono, markPng] = await Promise.all([
  readFile(join(ROOT, "assets", "fonts", "schibsted-grotesk-latin-800-normal.woff")),
  readFile(join(ROOT, "assets", "fonts", "schibsted-grotesk-latin-400-normal.woff")),
  readFile(join(ROOT, "assets", "fonts", "jetbrains-mono-latin-400-normal.woff")),
  readFile(join(ROOT, "public", "brand", "axion-mark-256.png")),
]);
const mark = `data:image/png;base64,${markPng.toString("base64")}`;

/** A label on a backing plate, placed beside a point and kept on the canvas. */
function plate(text: string, px: number, py: number, side: "left" | "right", above: boolean): Node {
  const width = text.length * 15 + 36;
  const left = Math.max(plot.left, Math.min(plot.right - width, side === "right" ? px + 22 : px - 22 - width));
  const top = above ? py - 62 : py + 16;
  return el(
    "div",
    {
      position: "absolute",
      left,
      top,
      display: "flex",
      fontFamily: "Mono",
      fontSize: 24,
      color: "#ECEFF1",
      background: "rgba(10,14,17,0.94)",
      border: `2px solid ${tone}`,
      borderRadius: 10,
      padding: "8px 16px",
    },
    text,
  );
}

const highPoint = { px: x(candles.indexOf(high)), py: y(high.h) };
const lowPoint = { px: x(candles.indexOf(low)), py: y(low.l) };

const tree = el(
  "div",
  {
    width: "100%",
    height: "100%",
    display: "flex",
    position: "relative",
    background: "#07090B",
    backgroundImage: "radial-gradient(900px 520px at 85% -10%, rgba(246,215,42,0.12), rgba(246,215,42,0) 70%)",
    color: "#ECEFF1",
    fontFamily: "Grotesk",
  },
  [
    el(
      "svg",
      { position: "absolute", left: 0, top: 0 },
      [
        svgEl("defs", {
          children: [
            svgEl("linearGradient", {
              id: "under",
              x1: "0",
              y1: "0",
              x2: "0",
              y2: "1",
              children: [
                svgEl("stop", { offset: "0%", stopColor: tone, stopOpacity: "0.20" }),
                svgEl("stop", { offset: "100%", stopColor: tone, stopOpacity: "0" }),
              ],
            }),
          ],
        }),
        ...levels.map((level) =>
          svgEl("path", {
            d: `M${plot.left} ${y(level).toFixed(1)} L${plot.right} ${y(level).toFixed(1)}`,
            stroke: "#FFFFFF",
            strokeOpacity: "0.06",
            strokeWidth: "2",
          }),
        ),
        ...candles.map((c, i) =>
          svgEl("path", {
            d: `M${x(i).toFixed(1)} ${y(c.h).toFixed(1)} L${x(i).toFixed(1)} ${y(c.l).toFixed(1)}`,
            stroke: "#8A94A0",
            strokeOpacity: "0.55",
            strokeWidth: "3",
          }),
        ),
        svgEl("path", { d: area, fill: "url(#under)" }),
        svgEl("path", { d: closes, stroke: tone, strokeWidth: "5", fill: "none", strokeLinejoin: "round" }),
        svgEl("circle", {
          cx: highPoint.px.toFixed(1),
          cy: highPoint.py.toFixed(1),
          r: "9",
          fill: "#07090B",
          stroke: tone,
          strokeWidth: "4",
        }),
        svgEl("circle", {
          cx: lowPoint.px.toFixed(1),
          cy: lowPoint.py.toFixed(1),
          r: "9",
          fill: "#07090B",
          stroke: tone,
          strokeWidth: "4",
        }),
      ],
      { width: String(W), height: String(H), viewBox: `0 0 ${W} ${H}` },
    ),
    // Title block, above the chart.
    el("div", { position: "absolute", left: 80, top: 64, display: "flex", flexDirection: "column" }, [
      el(
        "div",
        { fontFamily: "Mono", fontSize: 24, letterSpacing: "0.12em", color: "#8A94A0" },
        `${symbol.replace(/USDT$/, "/USDT")} · BINANCE · ${day(candles[0]?.t ?? 0)} · ${clock(candles[0]?.t ?? 0)} to ${clock((candles.at(-1)?.t ?? 0) + (candles[1] && candles[0] ? candles[1].t - candles[0].t : 0))} UTC`,
      ),
      el(
        "div",
        { marginTop: 12, fontSize: 64, fontWeight: 800, letterSpacing: "-0.03em", color: tone },
        `${move > 0 ? "+" : ""}${move.toFixed(1)}% from ${falling ? "high to low" : "low to high"}`,
      ),
    ]),
    // Right-hand price axis.
    ...levels.map((level) =>
      el(
        "div",
        {
          position: "absolute",
          left: plot.right + 22,
          top: y(level) - 15,
          fontFamily: "Mono",
          fontSize: 22,
          color: "#8A94A0",
        },
        money(level),
      ),
    ),
    // Time axis.
    ...ticks.map(({ c, i }) =>
      el(
        "div",
        {
          position: "absolute",
          left: x(i) - 34,
          top: plot.bottom + 16,
          fontFamily: "Mono",
          fontSize: 22,
          color: "#8A94A0",
        },
        clock(c.t),
      ),
    ),
    plate(
      `High ${money(high.h)} · ${clock(high.t)}`,
      highPoint.px,
      highPoint.py,
      highPoint.px < W / 2 ? "right" : "left",
      true,
    ),
    plate(
      `Low ${money(low.l)} · ${clock(low.t)}`,
      lowPoint.px,
      lowPoint.py,
      lowPoint.px < W / 2 ? "right" : "left",
      false,
    ),
    // Source, below the chart.
    el(
      "div",
      {
        position: "absolute",
        left: 80,
        right: 80,
        bottom: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      },
      [
        el(
          "div",
          { fontFamily: "Mono", fontSize: 20, color: "#8A94A0" },
          `Source: Binance public market data, ${interval} candles, UTC`,
        ),
        el("div", { display: "flex", alignItems: "center" }, [
          { type: "img", props: { src: mark, width: 30, height: 30, alt: "" } },
          el("div", { marginLeft: 12, fontSize: 22, fontWeight: 800, letterSpacing: "0.2em" }, "AXION"),
        ]),
      ],
    ),
  ],
);

const svg = await satori(tree as never, {
  width: W,
  height: H,
  fonts: [
    { name: "Grotesk", data: bold, weight: 800, style: "normal" },
    { name: "Grotesk", data: regular, weight: 400, style: "normal" },
    { name: "Mono", data: mono, weight: 400, style: "normal" },
  ],
});
await writeFile(out, await sharp(Buffer.from(svg)).png().toBuffer());

console.log(`Saved ${out} (${candles.length} candles).`);
console.log(
  `High ${money(high.h)} at ${clock(high.t)} UTC, low ${money(low.l)} at ${clock(low.t)} UTC, ${move.toFixed(2)}%.`,
);
console.log("Add this to the post's sources:");
console.log(`  - title: Binance ${symbol} ${interval} candles, ${day(from.getTime())}`);
console.log(`    url: ${url}`);
console.log(`    read: ${new Date().toISOString().slice(0, 10)}`);
