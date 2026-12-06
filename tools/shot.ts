/**
 * Real pictures for a post: a marked chart of real candles, or a screenshot of
 * a page on axioncrypto.net (docs/pictures.md).
 *
 *   pnpm shot src/content/posts/<slug>/<name>.shot.yaml
 *       takes <name>.png beside the description. A post folder instead of a
 *       file takes every description in it.
 *
 * A description is a few lines of YAML kept next to the picture, so a reviewer
 * can check every level and every typed-in value as text, and anyone can take
 * the picture again.
 */
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join, relative, sep } from "node:path";
import { z } from "astro/zod";
import sharp from "sharp";
import { parse } from "yaml";
import { candles } from "./lib/binance.ts";
import { openBrowser } from "./lib/browser.ts";
import { money, shootChart, shootPage } from "./lib/shots.ts";

const colour = z.enum(["red", "green", "yellow", "blue", "white"]);
const label = (max: number) =>
  z
    .string()
    .trim()
    .min(1)
    .max(max, `Keep it to ${max} characters or fewer: a trader's label is a few words.`)
    .refine((text) => !/[–—]/.test(text), "No en or em dashes (docs/writing.md).");
const when = z.coerce.date({ error: "Write times as 2026-12-04T20:00Z (UTC)." });

const chart = z
  .object({
    kind: z.literal("chart"),
    symbol: z.string().regex(/^[A-Z0-9]{5,20}$/, "A Binance symbol in capitals, like BTCUSDT."),
    interval: z
      .enum(["1m", "3m", "5m", "15m", "30m", "1h", "2h", "4h", "6h", "8h", "12h", "1d", "3d", "1w"])
      .default("1h"),
    from: when,
    to: when,
    width: z.number().int().min(480).max(900).default(600),
    height: z.number().int().min(320).max(700).default(420),
    lines: z
      .array(z.object({ price: z.number().positive(), label: label(26), colour: colour.default("yellow") }))
      .max(4, "At most four lines. More and none of them stands out.")
      .default([]),
    marks: z
      .array(
        z.object({
          at: z.union([z.literal("high"), z.literal("low"), when]),
          label: label(26),
          colour: colour.default("yellow"),
          side: z.enum(["above", "below"]).optional(),
        }),
      )
      .max(4, "At most four marks.")
      .default([]),
  })
  .refine((spec) => spec.to > spec.from, { message: "`to` must be after `from`.", path: ["to"] });

// Axion's own pages only. Never a results page: performance figures appear in
// a post only through the ::figures box (AGENTS.md, rule 7). Never a member's
// own pages.
const AXION = /^https:\/\/(?:blog\.)?axioncrypto\.net(?:\/|$)/;
const OFF_LIMITS = /^https:\/\/axioncrypto\.net\/(?:performance|analysts|dashboard|account|api)(?:\/|$|\?)/;

const page = z.object({
  kind: z.literal("page"),
  url: z
    .url()
    .refine(
      (url) => AXION.test(url),
      "Only pages on axioncrypto.net. Other sites: take the screenshot yourself (docs/pictures.md).",
    )
    .refine(
      (url) => !OFF_LIMITS.test(url),
      "Not that page: results come only from ::figures, and member pages are private.",
    ),
  width: z.number().int().min(360).max(1440).default(430),
  fill: z.record(z.string(), z.union([z.string(), z.number()]).transform(String)).default({}),
  click: z.array(z.string()).default([]),
  hide: z.array(z.string()).default([]),
  from: z.string().optional(),
  to: z.string().optional(),
  wait: z.number().int().min(0).max(10000).default(800),
});

const Description = z.discriminatedUnion("kind", [chart, page]);
type Description = z.infer<typeof Description>;

const shown = (file: string) => relative(process.cwd(), file).split(sep).join("/");

function read(file: string): Description | null {
  try {
    const result = Description.safeParse(parse(readFileSync(file, "utf8")));
    if (result.success) return result.data;
    console.error(`${shown(file)}: not taken.`);
    for (const issue of result.error.issues) console.error(`  ${issue.path.join(".") || "(top)"}: ${issue.message}`);
  } catch (error) {
    console.error(`${shown(file)}: not taken. ${(error as Error).message}`);
  }
  return null;
}

const args = process.argv.slice(2);
if (args.length === 0) {
  console.error("Usage: pnpm shot <post folder or name.shot.yaml> ...   (see docs/pictures.md)");
  process.exit(1);
}
const files = args.flatMap((path) =>
  statSync(path).isDirectory()
    ? readdirSync(path)
        .filter((name) => /\.shot\.ya?ml$/.test(name))
        .map((name) => join(path, name))
    : [path],
);
if (files.length === 0) {
  console.error("No .shot.yaml descriptions there. See docs/pictures.md for how to write one.");
  process.exit(1);
}

const browser = await openBrowser();
let failed = 0;
try {
  for (const file of files) {
    const spec = read(file);
    if (!spec) {
      failed++;
      continue;
    }
    const out = join(dirname(file), `${basename(file).replace(/\.shot\.ya?ml$/, "")}.png`);
    const notes: string[] = [];
    try {
      let png: Buffer;
      if (spec.kind === "chart") {
        const { candles: data, url } = await candles(spec.symbol, spec.interval, spec.from, spec.to);
        png = await shootChart(browser, spec, data);
        const high = data.reduce((a, b) => (b.h > a.h ? b : a));
        const low = data.reduce((a, b) => (b.l < a.l ? b : a));
        const clock = (t: number) => new Date(t).toISOString().slice(11, 16);
        notes.push(
          `High ${money(high.h)} in the ${clock(high.t)} UTC candle, low ${money(low.l)} in the ${clock(low.t)} UTC candle.`,
        );
        for (const line of spec.lines) {
          const hit = data.find((c) => c.l <= line.price && c.h >= line.price);
          notes.push(
            hit
              ? `${line.label}: first reached in the ${clock(hit.t)} UTC candle.`
              : `${line.label}: the price never reached ${money(line.price)} in this window.`,
          );
        }
        notes.push("The post's sources need this, if it is not there yet:");
        notes.push(
          `  - title: Binance ${spec.symbol} ${spec.interval} candles, ${spec.from.toISOString().slice(0, 16)}Z to ${spec.to.toISOString().slice(0, 16)}Z`,
        );
        notes.push(`    url: ${url}`);
        notes.push(`    read: ${new Date().toISOString().slice(0, 10)}`);
      } else {
        png = await shootPage(browser, spec);
      }
      writeFileSync(out, png);
      const meta = await sharp(png).metadata();
      console.log(`Saved ${shown(out)} (${meta.width}x${meta.height}).`);
      for (const note of notes) console.log(note);
      console.log(`In the post: ![What it shows and why](./${basename(out)} "What to look at")\n`);
    } catch (error) {
      failed++;
      console.error(`${shown(file)}: not taken. ${(error as Error).message}`);
    }
  }
} finally {
  await browser.close();
}
process.exit(failed > 0 ? 1 : 0);
