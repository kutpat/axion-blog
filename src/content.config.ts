import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

/**
 * The shape every post must have. A missing or wrong field fails the build,
 * with the field named, before a reviewer ever sees the post.
 *
 * One folder per post: src/content/posts/<slug>/index.md, with its pictures
 * beside it. The folder name is the address.
 */
const posts = defineCollection({
  loader: glob({
    pattern: "*/index.md",
    base: "./src/content/posts",
    generateId: ({ entry }) => entry.split("/")[0] ?? entry,
  }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(10).max(65),
        description: z.string().min(50).max(160),
        date: z.coerce.date(),
        updated: z.coerce.date().optional(),
        changes: z.string().min(10).optional(),
        author: reference("authors"),
        category: z.enum(["trade-breakdown", "recap", "guide", "news", "other"]),
        tags: z
          .array(z.string().regex(/^[a-z0-9-]+$/, "tags are lowercase-with-hyphens"))
          .max(5)
          .default([]),
        cover: image().optional(),
        coverAlt: z.string().min(10).optional(),
        sources: z
          .array(
            z.object({
              title: z.string().min(3),
              url: z.url(),
              read: z.coerce.date(),
            }),
          )
          .min(1, "every post lists at least one source (docs/research.md)"),
        credit: z.string().min(5).optional(),
        draft: z.boolean().default(false),
        /** Shown in the "Start here" row on the front page. An editor's choice, kept to a handful. */
        pick: z.boolean().default(false),
      })
      .refine((post) => (post.updated === undefined) === (post.changes === undefined), {
        message: "`updated` and `changes` go together: when a post was corrected, and what changed",
        path: ["changes"],
      })
      .refine((post) => post.cover === undefined || post.coverAlt !== undefined, {
        message: "a cover needs `coverAlt`",
        path: ["coverAlt"],
      }),
});

const authors = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/authors" }),
  schema: ({ image }) =>
    z.object({
      name: z.string().min(2),
      /** "team" for a shared byline such as Axion Team; structured data then names an organisation. */
      kind: z.enum(["person", "team"]).default("person"),
      role: z.string().optional(),
      avatar: image().optional(),
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
    }),
});

export const collections = { posts, authors };
