import { BUILD_TAG } from "../lib/site.ts";

/** The release this build is. The deploy workflow reads it through the edge to prove what is live. */
export function GET() {
  return new Response(`${BUILD_TAG}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
