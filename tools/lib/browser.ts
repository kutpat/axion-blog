/**
 * A headless browser for `pnpm shot`. Playwright's own Chromium when it is
 * installed, otherwise the Chrome or Edge already on the computer, so a writer
 * never has to download a browser just to take a picture.
 */
import { type Browser, chromium } from "playwright";

export async function openBrowser(): Promise<Browser> {
  const tries: { name: string; launch: () => Promise<Browser> }[] = [
    { name: "Playwright's Chromium", launch: () => chromium.launch() },
    { name: "Chrome", launch: () => chromium.launch({ channel: "chrome" }) },
    { name: "Edge", launch: () => chromium.launch({ channel: "msedge" }) },
  ];
  for (const attempt of tries) {
    try {
      return await attempt.launch();
    } catch {
      // Try the next one.
    }
  }
  throw new Error("No browser found. Install Chrome, or run: pnpm exec playwright install chromium");
}
