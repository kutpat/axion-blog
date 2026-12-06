import { type CollectionEntry, getCollection } from "astro:content";
import { PREVIEW } from "./site.ts";

export type Post = CollectionEntry<"posts">;

/** The moment this build ran. A post dated after it waits for the next release (B5). */
const BUILT_AT = new Date();

/**
 * Whether a post belongs in this build: in production, published and due; in a
 * pull request preview or on a writer's own machine (`pnpm dev`), everything.
 */
export function isVisible(post: Post): boolean {
  if (PREVIEW || import.meta.env.DEV) return true;
  return !post.data.draft && post.data.date.getTime() <= BUILT_AT.getTime();
}

/** Visible posts, newest first. */
export async function visiblePosts(): Promise<Post[]> {
  const all = await getCollection("posts");
  return all.filter(isVisible).sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Minutes to read at 220 words a minute, never less than one. */
export function readingMinutes(post: Post): number {
  const words = (post.body ?? "").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** The date a post last changed, for the sitemap and structured data. */
export function lastChanged(post: Post): Date {
  return post.data.updated ?? post.data.date;
}

/**
 * Up to `count` other posts worth reading next: same category first, then the
 * most shared tags, then the newest. Never the post itself.
 */
export function related(post: Post, all: Post[], count = 3): Post[] {
  const tags = new Set(post.data.tags);
  const score = (other: Post) =>
    (other.data.category === post.data.category ? 10 : 0) + other.data.tags.filter((tag) => tags.has(tag)).length;
  return all
    .filter((other) => other.id !== post.id)
    .sort((a, b) => score(b) - score(a) || b.data.date.getTime() - a.data.date.getTime())
    .slice(0, count);
}

/** Groups of four for the front page: one large card and three compact ones. */
export function inGroupsOfFour(posts: Post[]): Post[][] {
  const groups: Post[][] = [];
  for (let i = 0; i < posts.length; i += 4) groups.push(posts.slice(i, i + 4));
  return groups;
}

/** The address of a post's cover: its own picture if it has one, else the generated one. */
export function generatedCoverPath(post: Post): string {
  return `/cover/${post.id}.webp`;
}
