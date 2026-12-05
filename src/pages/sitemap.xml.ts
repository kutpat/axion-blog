import { getCollection } from "astro:content";
import { lastChanged, visiblePosts } from "../lib/posts.ts";
import { absolute } from "../lib/site.ts";

/**
 * `lastmod` is when a page's content changed, never when it was built. Google
 * only uses the field where it is consistently accurate and ignores it for the
 * whole site otherwise (the lesson of website decision 5.99).
 */
export async function GET() {
  const [posts, authors] = await Promise.all([visiblePosts(), getCollection("authors")]);

  const iso = (date: Date) => date.toISOString().slice(0, 10);
  const newest = posts[0] ? lastChanged(posts[0]) : null;

  const entries: { loc: string; lastmod: string | null }[] = [
    { loc: absolute("/"), lastmod: newest ? iso(newest) : null },
    ...posts.map((post) => ({ loc: absolute(`/${post.id}/`), lastmod: iso(lastChanged(post)) })),
  ];

  const tags = [...new Set(posts.flatMap((post) => post.data.tags))].sort();
  for (const tag of tags) {
    const tagged = posts.filter((post) => post.data.tags.includes(tag));
    const latest = tagged.map(lastChanged).sort((a, b) => b.getTime() - a.getTime())[0];
    entries.push({ loc: absolute(`/tag/${tag}/`), lastmod: latest ? iso(latest) : null });
  }

  for (const author of authors) {
    const written = posts.filter((post) => post.data.author.id === author.id);
    if (written.length === 0) continue;
    const latest = written.map(lastChanged).sort((a, b) => b.getTime() - a.getTime())[0];
    entries.push({ loc: absolute(`/author/${author.id}/`), lastmod: latest ? iso(latest) : null });
  }

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries.map(
      (entry) => `  <url><loc>${entry.loc}</loc>${entry.lastmod ? `<lastmod>${entry.lastmod}</lastmod>` : ""}</url>`,
    ),
    "</urlset>",
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
