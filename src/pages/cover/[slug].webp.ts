import type { APIContext } from "astro";
import { cover } from "../../lib/cover.ts";
import { type Post, visiblePosts } from "../../lib/posts.ts";
import { CATEGORY_LABEL } from "../../lib/site.ts";

/** A generated cover for every post that has no picture of its own. */
export async function getStaticPaths() {
  const posts = await visiblePosts();
  return posts.filter((post) => !post.data.cover).map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export async function GET({ props }: APIContext<{ post: Post }>) {
  const image = await cover(props.post.id, CATEGORY_LABEL[props.post.data.category]);
  return new Response(new Uint8Array(image), { headers: { "Content-Type": "image/webp" } });
}
