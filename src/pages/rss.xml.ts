import { getEntry } from "astro:content";
import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { visiblePosts } from "../lib/posts.ts";
import { absolute } from "../lib/site.ts";

/** Summaries with a link, not full text: the post is the place to read it. */
export async function GET(context: APIContext) {
  const posts = await visiblePosts();
  const items = await Promise.all(
    posts.map(async (post) => {
      const author = await getEntry(post.data.author);
      return {
        title: post.data.title,
        description: post.data.description,
        pubDate: post.data.date,
        link: absolute(`/${post.id}/`),
        author: author?.data.name,
        categories: post.data.tags,
      };
    }),
  );
  return rss({
    title: "Axion blog",
    description: "Trade breakdowns, results, guides and news from the Axion crypto trading community.",
    site: context.site ?? absolute("/"),
    items,
    customData: "<language>en</language>",
  });
}
