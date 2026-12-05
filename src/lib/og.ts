import { readFile } from "node:fs/promises";
import { join } from "node:path";
import satori from "satori";
import sharp from "sharp";

/**
 * Share cards, drawn at build time in the website's template (src/lib/og.tsx in
 * the Axion repo): masthead with the mark, an eyebrow, the title, one line of
 * summary, and the green curve that is a brand mark, not a chart.
 *
 * Nothing on a card is a figure (website decision 5.64). A card travels alone in
 * a Discord message and cannot carry the window and losses a figure needs.
 *
 * The faces are files in assets/fonts because Satori cannot read woff2.
 */

const ROOT = process.cwd();

let cached: Promise<{ bold: Buffer; regular: Buffer; mono: Buffer; mark: string }> | null = null;

function assets() {
  cached ??= (async () => {
    const [bold, regular, mono, mark] = await Promise.all([
      readFile(join(ROOT, "assets", "fonts", "schibsted-grotesk-latin-800-normal.woff")),
      readFile(join(ROOT, "assets", "fonts", "schibsted-grotesk-latin-400-normal.woff")),
      readFile(join(ROOT, "assets", "fonts", "jetbrains-mono-latin-400-normal.woff")),
      readFile(join(ROOT, "public", "brand", "axion-mark-256.png")),
    ]);
    return { bold, regular, mono, mark: `data:image/png;base64,${mark.toString("base64")}` };
  })();
  return cached;
}

function clamp(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length <= max ? clean : `${clean.slice(0, max - 1).trimEnd()}…`;
}

type Node = { type: string; props: Record<string, unknown> };

function h(
  type: string,
  style: Record<string, unknown>,
  children?: unknown,
  extra: Record<string, unknown> = {},
): Node {
  return { type, props: { style, children, ...extra } };
}

export interface Card {
  eyebrow: string;
  title: string;
  summary?: string;
}

export async function card({ eyebrow, title, summary }: Card): Promise<Buffer> {
  const { bold, regular, mono, mark } = await assets();

  const tree = h(
    "div",
    {
      width: "100%",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      background: "#07090B",
      backgroundImage: "radial-gradient(760px 520px at 88% -12%, rgba(246,215,42,0.16), rgba(246,215,42,0) 70%)",
      color: "#FFFFFF",
      fontFamily: "Grotesk",
      position: "relative",
    },
    [
      h(
        "div",
        {
          display: "flex",
          alignItems: "center",
          padding: "0 56px",
          height: 108,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
        },
        [
          { type: "img", props: { src: mark, width: 54, height: 54, alt: "" } },
          h("div", { marginLeft: 18, fontSize: 34, fontWeight: 800, letterSpacing: "0.2em" }, "AXION"),
          h("div", { marginLeft: "auto", fontFamily: "Mono", fontSize: 19, color: "#8A94A0" }, "blog.axioncrypto.net"),
        ],
      ),
      h("div", { display: "flex", flexDirection: "column", padding: "60px 56px 0" }, [
        h(
          "div",
          {
            fontFamily: "Mono",
            fontSize: 20,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#F6D72A",
          },
          clamp(eyebrow, 46),
        ),
        h(
          "div",
          {
            marginTop: 26,
            fontSize: title.length > 42 ? 66 : 80,
            fontWeight: 800,
            letterSpacing: "-0.035em",
            lineHeight: 1.04,
            maxWidth: 940,
          },
          clamp(title, 78),
        ),
        ...(summary
          ? [
              h(
                "div",
                { marginTop: 26, fontSize: 27, lineHeight: 1.45, color: "#98A2AE", maxWidth: 760 },
                clamp(summary, 128),
              ),
            ]
          : []),
      ]),
      h(
        "svg",
        { position: "absolute", right: 0, bottom: -8, opacity: 0.38 },
        [
          {
            type: "path",
            props: {
              d: "M0 206 L66 198 L132 210 L198 172 L264 180 L330 130 L396 142 L462 88 L528 100 L594 44 L660 28",
              stroke: "#35D07F",
              strokeWidth: "5",
              fill: "none",
              strokeLinejoin: "round",
            },
          },
        ],
        { width: "660", height: "230", viewBox: "0 0 660 230" },
      ),
    ],
  );

  const svg = await satori(tree as never, {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Grotesk", data: bold, weight: 800, style: "normal" },
      { name: "Grotesk", data: regular, weight: 400, style: "normal" },
      { name: "Mono", data: mono, weight: 400, style: "normal" },
    ],
  });
  return sharp(Buffer.from(svg)).png().toBuffer();
}
