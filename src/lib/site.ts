/**
 * Everything the blog says about where things are, in one place.
 *
 * Copy here is shared with axioncrypto.net and approved there. Change it in
 * both places or not at all.
 */

export const SITE_URL = "https://blog.axioncrypto.net";
export const WEBSITE_URL = "https://axioncrypto.net";

/**
 * The blog's own Discord invite. Every join button on the blog uses it and
 * nothing else does, so the joins it brings can be counted (decision B12).
 * Never swap in discord.gg/money here.
 */
export const BLOG_INVITE = "https://discord.gg/xaNPncXatN";

/** The website's footer sentence, verbatim. Approved copy: do not reword. */
export const RISK_SENTENCE =
  "Trading involves substantial risk of loss. Nothing here is financial advice and no outcome " +
  "is promised. Past results do not indicate future performance.";

/** The operating entity. Fixed year, as on the website: a legal identification is checked, not computed. */
export const IDENTITY_LINE = "© 2026 Axion Trading";

/**
 * Umami. The website id is created in the Umami admin for blog.axioncrypto.net.
 * Empty means no tracker at all. The loader in public/a.js only runs on the
 * production hostname, so previews and local builds never report.
 */
export const UMAMI: { readonly websiteId: string; readonly src: string; readonly domain: string } = {
  websiteId: "28ace505-0f8a-4148-a758-7a321f4a0b3f",
  src: "https://stats.axioncrypto.net/script.js",
  domain: "blog.axioncrypto.net",
};

/** Umami event names. Umami groups on the exact string, so they live here and nowhere else. */
export const EVENT = {
  join: "blog-join",
  website: "blog-to-website",
  share: "blog-share",
} as const;

export const HEADER_LINKS = [
  { href: `${WEBSITE_URL}/performance`, label: "Performance" },
  { href: `${WEBSITE_URL}/learn`, label: "Learn" },
  { href: `${WEBSITE_URL}/membership`, label: "Membership" },
] as const;

export const FOOTER_LINKS = [
  { href: `${WEBSITE_URL}/`, label: "axioncrypto.net" },
  { href: `${WEBSITE_URL}/official-links`, label: "Official links" },
  { href: `${WEBSITE_URL}/safety`, label: "Safety" },
  { href: `${WEBSITE_URL}/legal/terms`, label: "Terms" },
  { href: `${WEBSITE_URL}/legal/privacy`, label: "Privacy" },
  { href: `${WEBSITE_URL}/legal/risk-disclosure`, label: "Risk disclosure" },
] as const;

export const CATEGORY_LABEL = {
  "trade-breakdown": "Trade breakdown",
  recap: "Results",
  guide: "Guide",
  news: "News",
  other: "Notes",
} as const;

/** The chips on the front page and the titles of the category pages. */
export const CATEGORY_PLURAL = {
  "trade-breakdown": "Trade breakdowns",
  recap: "Results",
  guide: "Guides",
  news: "News",
  other: "Notes",
} as const;

export const CATEGORIES = Object.keys(CATEGORY_LABEL) as Category[];

export type Category = keyof typeof CATEGORY_LABEL;

/**
 * Slugs a post may not take, because a page or file already lives there.
 * The writing check rejects them before the build has to.
 */
export const RESERVED_SLUGS = [
  "tag",
  "author",
  "og",
  "rss.xml",
  "sitemap.xml",
  "robots.txt",
  "version.txt",
  "404",
  "a.js",
  "post.js",
  "brand",
  "category",
  "cover",
  "_astro",
] as const;

/** True in pull request previews: drafts shown, everything `noindex`. */
export const PREVIEW = process.env.PREVIEW === "1";

/** The pull request a preview belongs to, for the preview bar. */
export const PREVIEW_PR = process.env.PR_NUMBER ?? "";

/** The release this build is. Written to /version.txt for the deploy check. */
export const BUILD_TAG = process.env.BUILD_TAG ?? "dev";

/**
 * An internal link, with the preview base path in front when there is one.
 * Every link between blog pages goes through this, or previews break.
 */
export function href(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  const clean = path.startsWith("/") ? path : `/${path}`;
  return `${base}${clean}`;
}

/** The production address of a page, for canonical links and structured data. */
export function absolute(path: string): string {
  return new URL(path, SITE_URL).toString();
}

const DATE = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "5 Dec 2026". UTC, so a post's date never depends on where it was built. */
export function formatDate(date: Date): string {
  return DATE.format(date);
}
