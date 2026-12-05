import type { CollectionEntry } from "astro:content";
import { lastChanged, type Post } from "./posts.ts";
import { absolute, WEBSITE_URL } from "./site.ts";

/**
 * The publisher is the same organisation the website describes, by the same
 * @id, so search engines read the blog as part of Axion rather than a second
 * brand. "Axion Trading" is the company; "Axion" its other name (5.62).
 */
export const PUBLISHER = {
  "@type": "Organization",
  "@id": `${WEBSITE_URL}/#organization`,
  name: "Axion Trading",
  alternateName: "Axion",
  url: WEBSITE_URL,
  logo: { "@type": "ImageObject", url: `${WEBSITE_URL}/brand/icon-512.png` },
};

export const BLOG_ID = absolute("/#blog");

export function blogJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": BLOG_ID,
    name: "Axion blog",
    url: absolute("/"),
    publisher: PUBLISHER,
    inLanguage: "en",
  };
}

export function postJsonLd(post: Post, author: CollectionEntry<"authors"> | undefined) {
  const url = absolute(`/${post.id}/`);
  const byline = author
    ? {
        "@type": author.data.kind === "team" ? "Organization" : "Person",
        name: author.data.name,
        url: absolute(`/author/${author.id}/`),
      }
    : PUBLISHER;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.data.title,
    description: post.data.description,
    datePublished: post.data.date.toISOString(),
    dateModified: lastChanged(post).toISOString(),
    author: byline,
    publisher: PUBLISHER,
    image: absolute(`/og/${post.id}.png`),
    mainEntityOfPage: url,
    isPartOf: { "@id": BLOG_ID },
    inLanguage: "en",
    keywords: post.data.tags.join(", ") || undefined,
    citation: post.data.sources.map((source) => source.url),
  };
}
