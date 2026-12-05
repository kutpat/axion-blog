import { readFile } from "node:fs/promises";
import { join } from "node:path";
import satori from "satori";
import sharp from "sharp";

/**
 * The cover a post gets when its writer has not added a picture.
 *
 * Dark Axion ground, the mark, the category, and a curve. The curve is a brand
 * mark in the share cards' style, not a chart: no axis, no scale, no labels,
 * read from nothing (website decision 5.64). It is seeded from the post's
 * address, so every post's cover is different and the same post's cover never
 * changes between builds.
 *
 * No title: the cover sits right under the title on the post page and beside
 * it on cards, so repeating it would only be noise.
 */

const ROOT = process.cwd();
export const COVER = { width: 1600, height: 900 } as const;

let cached: Promise<{ bold: Buffer; mono: Buffer; mark: string }> | null = null;

function assets() {
  cached ??= (async () => {
    const [bold, mono, mark] = await Promise.all([
      readFile(join(ROOT, "assets", "fonts", "schibsted-grotesk-latin-800-normal.woff")),
      readFile(join(ROOT, "assets", "fonts", "jetbrains-mono-latin-400-normal.woff")),
      readFile(join(ROOT, "public", "brand", "axion-mark-256.png")),
    ]);
    return { bold, mono, mark: `data:image/png;base64,${mark.toString("base64")}` };
  })();
  return cached;
}

/** A small deterministic random generator, seeded from a string. */
function seeded(seed: string): () => number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h ^= h << 13;
    h ^= h >>> 17;
    h ^= h << 5;
    return ((h >>> 0) % 100000) / 100000;
  };
}

/** A drifting line across the lower half, ending higher than it starts. */
function curve(seed: string): { line: string; area: string } {
  const rand = seeded(seed);
  const steps = 26;
  const width = COVER.width;
  const top = 430;
  const bottom = 820;
  let y = bottom - 60 - rand() * 80;
  const points: [number, number][] = [];
  for (let i = 0; i <= steps; i++) {
    const x = (width / steps) * i;
    const drift = -((bottom - top) / steps) * 0.55;
    y = Math.min(bottom - 20, Math.max(top, y + drift + (rand() - 0.45) * 70));
    points.push([Math.round(x), Math.round(y)]);
  }
  const line = points.map(([x, py], i) => `${i === 0 ? "M" : "L"}${x} ${py}`).join(" ");
  const area = `${line} L${width} ${COVER.height} L0 ${COVER.height} Z`;
  return { line, area };
}

type Node = { type: string; props: Record<string, unknown> };
const h = (
  type: string,
  style: Record<string, unknown>,
  children?: unknown,
  extra: Record<string, unknown> = {},
): Node => ({
  type,
  props: { style, children, ...extra },
});

export async function cover(seed: string, label: string): Promise<Buffer> {
  const { bold, mono, mark } = await assets();
  const { line, area } = curve(seed);

  const tree = h(
    "div",
    {
      width: "100%",
      height: "100%",
      display: "flex",
      background: "#07090B",
      backgroundImage:
        "radial-gradient(900px 600px at 90% -10%, rgba(246,215,42,0.20), rgba(246,215,42,0) 70%), radial-gradient(700px 500px at 0% 110%, rgba(53,208,127,0.10), rgba(53,208,127,0) 70%)",
      color: "#ECEFF1",
      fontFamily: "Grotesk",
      position: "relative",
    },
    [
      h(
        "svg",
        { position: "absolute", left: 0, top: 0 },
        [
          {
            type: "defs",
            props: {
              children: [
                {
                  type: "linearGradient",
                  props: {
                    id: "fill",
                    x1: "0",
                    y1: "0",
                    x2: "0",
                    y2: "1",
                    children: [
                      { type: "stop", props: { offset: "0%", stopColor: "#35D07F", stopOpacity: "0.22" } },
                      { type: "stop", props: { offset: "100%", stopColor: "#35D07F", stopOpacity: "0" } },
                    ],
                  },
                },
              ],
            },
          },
          ...[300, 420, 540, 660, 780].map((y) => ({
            type: "path",
            props: { d: `M0 ${y} L${COVER.width} ${y}`, stroke: "#FFFFFF", strokeOpacity: "0.05", strokeWidth: "2" },
          })),
          { type: "path", props: { d: area, fill: "url(#fill)" } },
          {
            type: "path",
            props: {
              d: line,
              stroke: "#35D07F",
              strokeWidth: "6",
              fill: "none",
              strokeLinejoin: "round",
              opacity: "0.8",
            },
          },
        ],
        { width: String(COVER.width), height: String(COVER.height), viewBox: `0 0 ${COVER.width} ${COVER.height}` },
      ),
      // Satori adds padding outside a 100% box, so the inset lives on this
      // layer; positioned after the curve, it also paints above it.
      h(
        "div",
        {
          position: "absolute",
          left: 80,
          top: 72,
          right: 80,
          bottom: 72,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        },
        [
          h("div", { display: "flex", alignItems: "center" }, [
            { type: "img", props: { src: mark, width: 64, height: 64, alt: "" } },
            h("div", { marginLeft: 20, fontSize: 40, fontWeight: 800, letterSpacing: "0.2em" }, "AXION"),
            h(
              "div",
              {
                marginLeft: 22,
                fontFamily: "Mono",
                fontSize: 22,
                letterSpacing: "0.16em",
                color: "#F6D72A",
                border: "2px solid rgba(246,215,42,0.45)",
                borderRadius: 10,
                padding: "6px 14px",
              },
              "BLOG",
            ),
          ]),
          h("div", { display: "flex", alignItems: "flex-end", justifyContent: "space-between" }, [
            h(
              "div",
              {
                fontFamily: "Mono",
                fontSize: 30,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#07090B",
                background: "#F6D72A",
                borderRadius: 10,
                padding: "10px 18px",
              },
              label,
            ),
            h("div", { fontFamily: "Mono", fontSize: 24, color: "#8A94A0" }, "blog.axioncrypto.net"),
          ]),
        ],
      ),
    ],
  );

  const svg = await satori(tree as never, {
    ...COVER,
    fonts: [
      { name: "Grotesk", data: bold, weight: 800, style: "normal" },
      { name: "Mono", data: mono, weight: 400, style: "normal" },
    ],
  });
  return sharp(Buffer.from(svg)).webp({ quality: 82 }).toBuffer();
}
