import { absolute, PREVIEW } from "../lib/site.ts";

/**
 * Everything is open to crawlers, AI crawlers included, as on the website
 * (5.68). A preview build says no to everyone, as a second guard beside the
 * noindex on every preview page.
 */
export function GET() {
  const body = PREVIEW
    ? "User-agent: *\nDisallow: /\n"
    : `User-agent: *\nAllow: /\n\nSitemap: ${absolute("/sitemap.xml")}\n`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
