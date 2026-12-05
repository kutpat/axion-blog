/**
 * Saves today's performance figures from axioncrypto.net as a dated snapshot.
 *
 *   pnpm figures
 *
 * Writes src/data/figures/<YYYY-MM-DD>.json. A post then shows them with
 *
 *   ::figures{snapshot=2026-12-05 window=30}
 *
 * The snapshot never changes after it is written, so a post keeps showing the
 * figures it was written about, with the date they were read. Never type a
 * performance figure into a post by hand (docs/claims.md).
 */
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const SOURCE = "https://axioncrypto.net/performance/figures.json";

const response = await fetch(SOURCE, { headers: { Accept: "application/json" } });
if (!response.ok) {
  console.error(`Could not read ${SOURCE}: HTTP ${response.status}. Try again in a few minutes.`);
  process.exit(1);
}
const figures = (await response.json()) as { schema?: string; windows?: unknown[] };
if (!Array.isArray(figures.windows)) {
  console.error(`${SOURCE} did not return the expected document (no "windows"). Nothing written.`);
  process.exit(1);
}

const readAt = new Date();
const day = readAt.toISOString().slice(0, 10);
const dir = join(process.cwd(), "src", "data", "figures");
await mkdir(dir, { recursive: true });
const file = join(dir, `${day}.json`);
await writeFile(file, `${JSON.stringify({ read_at: readAt.toISOString(), source: SOURCE, figures }, null, 2)}\n`);

const windows = (figures.windows as { window_days: number }[]).map((w) => w.window_days).join(", ");
console.log(`Saved ${file}`);
console.log(`Windows in this snapshot (days): ${windows}`);
console.log(`Use it with: ::figures{snapshot=${day} window=<one of those>}`);
