/**
 * The picture check (docs/design.md).
 *
 *   pnpm check:images                every post
 *   node tools/check-images.ts <post folder or index.md> ...
 *
 * Errors: a picture that is missing, has no useful alt text, is too heavy, is a
 * cover too small to look sharp, carries location data, or is a stock or
 * generated picture with no `credit`. The repo is public, so a phone photo's
 * GPS position would be downloadable by anyone: `pnpm fix:images` strips it.
 */
import { existsSync, readdirSync, statSync } from "node:fs";
import { basename, dirname, join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";
import exifReader from "exif-reader";
import sharp from "sharp";
import { readPost } from "./lib/markdown.ts";

export interface ImageFinding {
  path: string;
  level: "error" | "warn";
  message: string;
}

const PICTURE = /\.(png|jpe?g|webp|gif|avif)$/i;
const MAX_BYTES = 3 * 1024 * 1024;
const GENERIC_ALT = /^(?:an? )?(?:image|picture|photo|screenshot|chart|graph|figure|img)(?: of)?\.?$/i;

/** True when the picture's EXIF block carries a GPS position. */
export async function hasLocation(file: string): Promise<boolean> {
  const meta = await sharp(file).metadata();
  if (!meta.exif) return false;
  try {
    const exif = exifReader(meta.exif) as { GPSInfo?: Record<string, unknown> };
    return Boolean(exif.GPSInfo && Object.keys(exif.GPSInfo).length > 0);
  } catch {
    return false;
  }
}

export async function checkFolder(folder: string): Promise<ImageFinding[]> {
  const out: ImageFinding[] = [];
  const index = join(folder, "index.md");
  if (!existsSync(index)) return out;
  const post = readPost(index);
  const rel = (file: string) => relative(process.cwd(), file).split(sep).join("/");

  const referenced = new Map<string, string>();
  for (const match of post.body.matchAll(/!\[([^\]]*)\]\(\s*(\.\/[^)\s]+)(?:\s+"[^"]*")?\s*\)/g)) {
    referenced.set(join(folder, match[2] ?? ""), (match[1] ?? "").trim());
  }
  const cover = typeof post.data.cover === "string" ? join(folder, post.data.cover) : null;
  if (cover) referenced.set(cover, typeof post.data.coverAlt === "string" ? post.data.coverAlt : "");

  for (const match of post.body.matchAll(/!\[[^\]]*\]\(\s*(https?:\/\/[^)\s]+)/g)) {
    out.push({
      path: rel(index),
      level: "error",
      message: `Picture linked from another site (${match[1]}). Save it into the post folder and link ./name.png, so it cannot vanish or change.`,
    });
  }

  for (const [file, alt] of referenced) {
    if (!existsSync(file)) {
      out.push({ path: rel(index), level: "error", message: `Picture not found: ${rel(file)}` });
      continue;
    }
    if (alt === "" || GENERIC_ALT.test(alt) || alt.split(/\s+/).length < 3) {
      out.push({
        path: rel(file),
        level: "error",
        message:
          'Alt text must say what the picture shows and why it is there, in a few words (not "chart" or "image").',
      });
    }
  }

  // A description for `pnpm shot` needs the picture it takes, beside it.
  for (const name of readdirSync(folder)) {
    const described = /^(.*)\.shot\.ya?ml$/.exec(name);
    if (described && !existsSync(join(folder, `${described[1]}.png`))) {
      out.push({
        path: rel(join(folder, name)),
        level: "error",
        message: `Its picture has not been taken yet. Run: pnpm shot ${rel(join(folder, name))}`,
      });
    }
  }

  const credit = typeof post.data.credit === "string" && post.data.credit.trim().length > 0;
  for (const name of readdirSync(folder)) {
    if (!PICTURE.test(name)) continue;
    const file = join(folder, name);
    const size = statSync(file).size;
    if (size > MAX_BYTES) {
      out.push({
        path: rel(file),
        level: "error",
        message: `${(size / 1024 / 1024).toFixed(1)} MB. Keep originals under 3 MB: export at 2400px wide or less.`,
      });
    }
    const meta = await sharp(file).metadata();
    if (file === cover && (meta.width ?? 0) < 1200) {
      out.push({
        path: rel(file),
        level: "error",
        message: `Cover is ${meta.width}px wide. Covers need 1200px or more (1600x900 is ideal).`,
      });
    } else if ((meta.width ?? 0) < 800) {
      out.push({ path: rel(file), level: "warn", message: `Only ${meta.width}px wide. It will look soft on a phone.` });
    }
    if (await hasLocation(file)) {
      out.push({ path: rel(file), level: "error", message: "Contains a GPS location. Run: pnpm fix:images" });
    }
    if (/^(?:stock|ai)-/i.test(name) && !credit) {
      out.push({
        path: rel(file),
        level: "error",
        message: "Stock or generated picture with no `credit` in the frontmatter: who made it, and the licence.",
      });
    }
    if (!referenced.has(file)) {
      out.push({ path: rel(file), level: "warn", message: "Not used in the post. Delete it or use it." });
    }
  }
  return out;
}

export function postFolders(): string[] {
  const root = join("src", "content", "posts");
  if (!existsSync(root)) return [];
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(root, entry.name));
}

async function main(): Promise<void> {
  const args = process.argv.slice(2).filter((a) => !a.startsWith("--"));
  const folders =
    args.length > 0 ? [...new Set(args.map((a) => (basename(a) === "index.md" ? dirname(a) : a)))] : postFolders();
  let errors = 0;
  let warnings = 0;
  for (const folder of folders) {
    for (const finding of await checkFolder(folder)) {
      console.log(`${finding.path}  ${finding.level === "error" ? "ERROR" : "warn "}  ${finding.message}`);
      if (finding.level === "error") errors++;
      else warnings++;
    }
  }
  console.log(`\nPicture check: ${folders.length} post(s), ${errors} error(s), ${warnings} warning(s).`);
  process.exit(errors > 0 ? 1 : 0);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) await main();
