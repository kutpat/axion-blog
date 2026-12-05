import type { APIContext } from "astro";
import { card } from "../../lib/og.ts";
import { type Post, visiblePosts } from "../../lib/posts.ts";
import { CATEGORY_LABEL, formatDate } from "../../lib/site.ts";

export async function getStaticPaths() {
  const posts = await visiblePosts();
  return [
    { params: { slug: "index" }, props: { post: null } },
    ...posts.map((post) => ({ params: { slug: post.id }, props: { post } })),
  ];
}

export async function GET({ props }: APIContext<{ post: Post | null }>) {
  const { post } = props;
  const png = post
    ? await card({
        eyebrow: `${CATEGORY_LABEL[post.data.category]} · ${formatDate(post.data.date)}`,
        title: post.data.title,
        summary: post.data.description,
      })
    : await card({
        eyebrow: "Axion blog",
        title: "Notes from the Axion desk",
        summary: "Trade breakdowns, results, guides and news, with the sources for every claim.",
      });
  return new Response(new Uint8Array(png), { headers: { "Content-Type": "image/png" } });
}
