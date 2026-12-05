/**
 * Link check, run after `astro build` (it reads dist/).
 *
 *   pnpm check:links              links between blog pages, and links into axioncrypto.net
 *   pnpm check:links --external   also every outside link (slow; run weekly, not per PR)
 *
 * A broken link inside the blog or into the website fails. An outside link that
 * fails is reported but never fails the run: other people's sites go down.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
const external = process.argv.includes("--external");

if (!existsSync(DIST)) {
  console.error("No dist/ folder. Run `pnpm build` first.");
  process.exit(1);
}

function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return htmlFiles(path);
    return name.endsWith(".html") ? [path] : [];
  });
}

const pages = htmlFiles(DIST);
const internal = new Map<string, Set<string>>();
const website = new Map<string, Set<string>>();
const outside = new Map<string, Set<string>>();

const add = (map: Map<string, Set<string>>, url: string, page: string) => {
  if (!map.has(url)) map.set(url, new Set());
  map.get(url)?.add(page.slice(DIST.length));
};

for (const page of pages) {
  const html = readFileSync(page, "utf8");
  for (const match of html.matchAll(/<a\s[^>]*href="([^"#]+)(?:#[^"]*)?"/g)) {
    const url = match[1] ?? "";
    if (url.startsWith("/") && !url.startsWith("//")) add(internal, url, page);
    else if (/^https:\/\/axioncrypto\.net(\/|$)/.test(url)) add(website, url, page);
    else if (/^https?:\/\//.test(url) && !/^https:\/\/blog\.axioncrypto\.net/.test(url)) add(outside, url, page);
  }
}

let failures = 0;

for (const [url, from] of internal) {
  const path = decodeURI(url.split("?")[0] ?? url);
  const candidates = [join(DIST, path), join(DIST, path, "index.html")];
  if (
    !candidates.some(
      (candidate) =>
        existsSync(candidate) && (statSync(candidate).isFile() || existsSync(join(candidate, "index.html"))),
    )
  ) {
    console.log(`ERROR  broken link ${url}  (on ${[...from].join(", ")})`);
    failures++;
  }
}

async function status(url: string): Promise<number> {
  try {
    const response = await fetch(url, { method: "GET", redirect: "follow", signal: AbortSignal.timeout(15000) });
    return response.status;
  } catch {
    return 0;
  }
}

for (const [url, from] of website) {
  const code = await status(url);
  if (code < 200 || code >= 400) {
    console.log(`ERROR  ${url} answered ${code || "nothing"}  (on ${[...from].join(", ")})`);
    failures++;
  }
}

let outsideFailures = 0;
if (external) {
  for (const [url, from] of outside) {
    const code = await status(url);
    if (code < 200 || code >= 400) {
      console.log(`warn   ${url} answered ${code || "nothing"}  (on ${[...from].join(", ")})`);
      outsideFailures++;
    }
  }
}

console.log(
  `\nLink check: ${internal.size} blog link(s), ${website.size} website link(s)${external ? `, ${outside.size} outside link(s) (${outsideFailures} failing)` : ""}. ${failures} broken.`,
);
process.exit(failures > 0 ? 1 : 0);
