/**
 * The writing and claims check (docs/writing.md, docs/claims.md).
 *
 *   pnpm check:writing                       every post
 *   pnpm check:writing src/content/posts/x/index.md
 *   node tools/check-writing.ts --staged     posts staged for commit
 *
 * Errors stop the commit and the merge. Warnings are for the writer and the
 * reviewer to judge. It runs after every edit in Claude, before every commit,
 * and in CI, so it does not matter which agent wrote the post.
 */
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { bodyLines, type PostFile, position, readPost } from "./lib/markdown.ts";
import {
  CLAIMS,
  COMPETITOR_LINKS,
  EMOJI,
  FIGURES,
  FORMAT,
  HEADING_CONCLUSION,
  HEADING_TEMPLATE,
  type Level,
  OPENERS,
  OWN_INVITES,
  PHRASES,
  PRICES,
  type Rule,
  TITLE,
} from "./rules.ts";

export interface Finding {
  path: string;
  line: number;
  column: number;
  level: Level;
  rule: string;
  message: string;
  excerpt?: string;
}

const RESERVED = new Set([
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
]);

function scan(post: PostFile, text: string, rules: Rule[], out: Finding[]): void {
  for (const rule of rules) {
    const pattern = new RegExp(
      rule.pattern.source,
      rule.pattern.flags.includes("g") ? rule.pattern.flags : `${rule.pattern.flags}g`,
    );
    for (const match of text.matchAll(pattern)) {
      const raw = match[0];
      const lead = raw.length - raw.trimStart().length;
      const at = position(post, (match.index ?? 0) + lead);
      out.push({
        path: post.path,
        ...at,
        level: rule.level,
        rule: rule.id,
        message: rule.message,
        excerpt: raw.trim(),
      });
    }
  }
}

function scanField(post: PostFile, field: "title" | "description", rules: Rule[], out: Finding[]): void {
  const value = post.data[field];
  if (typeof value !== "string") return;
  const lineIndex = post.raw.split("\n").findIndex((line) => line.startsWith(`${field}:`));
  for (const rule of rules) {
    const pattern = new RegExp(
      rule.pattern.source,
      rule.pattern.flags.includes("g") ? rule.pattern.flags : `${rule.pattern.flags}g`,
    );
    for (const match of value.matchAll(pattern)) {
      out.push({
        path: post.path,
        line: lineIndex + 1,
        column: 1,
        level: rule.level,
        rule: rule.id,
        message: `${field}: ${rule.message}`,
        excerpt: match[0].trim(),
      });
    }
  }
}

function words(text: string): string[] {
  return text.split(/\s+/).filter((word) => /[A-Za-z0-9]/.test(word));
}

function sentences(prose: string): { text: string; offset: number }[] {
  const out: { text: string; offset: number }[] = [];
  const flat = prose.replace(/^#{1,6}\s.*$/gm, (m) => " ".repeat(m.length));
  const pattern = /[^.!?\n][^.!?]*?(?:[.!?]+(?=\s|$)|\n\n|$)/g;
  for (const match of flat.matchAll(pattern)) {
    const text = match[0].replace(/\s+/g, " ").trim();
    if (words(text).length >= 3) out.push({ text, offset: match.index ?? 0 });
  }
  return out;
}

function structure(post: PostFile, out: Finding[]): void {
  const lines = bodyLines(post);
  const headings = lines.filter((l) => /^#{1,6}\s/.test(l.text));

  for (const h of headings) {
    const level = (/^#+/.exec(h.text)?.[0] ?? "").length;
    const title = h.text.replace(/^#+\s+/, "").trim();
    const add = (rule: string, lvl: Level, message: string) =>
      out.push({ path: post.path, line: h.line, column: 1, level: lvl, rule, message, excerpt: h.text.trim() });

    if (level === 1) add("heading-h1", "error", "No H1 in the body: the title is the H1. Use ## for sections.");
    if (level >= 4)
      add("heading-depth", "error", "Use ## and ### only. Deeper headings mean the post needs restructuring.");
    if (HEADING_CONCLUSION.test(h.text))
      add("heading-conclusion", "error", "No conclusion heading. End when the point is made.");
    if (HEADING_TEMPLATE.test(h.text))
      add("heading-template", "warn", "Template furniture. Keep it only if a reader truly needs it.");
    const rest = words(title)
      .slice(1)
      .filter((word) => /^[A-Za-z]/.test(word) && word.length > 3);
    const capitalised = rest.filter((word) => /^[A-Z][a-z]/.test(word));
    if (rest.length >= 2 && capitalised.length / rest.length > 0.6) {
      add("heading-case", "warn", "Sentence case for headings: capitalise only the first word and names.");
    }
  }

  const questionHeadings = headings.filter((h) => h.text.trim().endsWith("?"));
  if (headings.length >= 3 && questionHeadings.length === headings.length) {
    out.push({
      path: post.path,
      line: headings[0]?.line ?? post.bodyLine,
      column: 1,
      level: "warn",
      rule: "heading-questions",
      message: "Every heading is a question. Use statements for most of them.",
    });
  }

  const sents = sentences(post.prose);
  const lengths = sents.map((s) => words(s.text).length);
  if (lengths.length >= 10) {
    const mean = lengths.reduce((a, b) => a + b, 0) / lengths.length;
    const sd = Math.sqrt(lengths.reduce((a, b) => a + (b - mean) ** 2, 0) / lengths.length);
    if (sd / mean < 0.35) {
      out.push({
        path: post.path,
        line: post.bodyLine,
        column: 1,
        level: "warn",
        rule: "rhythm",
        message: `Sentences are all about the same length (average ${mean.toFixed(0)} words). Mix short ones with longer ones.`,
      });
    }
  }

  for (let i = 2; i < sents.length; i++) {
    const first = (s?: { text: string }) => (s ? (words(s.text)[0] ?? "").toLowerCase().replace(/[^a-z]/g, "") : "");
    const a = first(sents[i - 2]);
    if (a && a === first(sents[i - 1]) && a === first(sents[i])) {
      const at = position(post, sents[i]?.offset ?? 0);
      out.push({
        path: post.path,
        ...at,
        level: "warn",
        rule: "same-opener",
        message: `Three sentences in a row start with "${a}". Vary them.`,
      });
    }
  }

  const contrast = [
    ...post.prose.matchAll(
      /\b(?:it(?:'|’)?s|is|was|isn(?:'|’)?t|wasn(?:'|’)?t) not (?:just |only |merely |simply )?[^.?!\n]{1,60}?(?:,|;) (?:it(?:'|’)?s|but)\b|\bnot only\b[^.?!]{0,80}\bbut(?: also)?\b|\bisn(?:'|’)?t (?:just |only )?about\b/gi,
    ),
  ];
  if (contrast.length > 1) {
    const at = position(post, contrast[1]?.index ?? 0);
    out.push({
      path: post.path,
      ...at,
      level: "warn",
      rule: "not-x-but-y",
      message: `"Not X, but Y" appears ${contrast.length} times. Once per post at most.`,
    });
  }

  const triads = [...post.prose.matchAll(/\b[A-Za-z]+, [A-Za-z]+,? and [A-Za-z]+\b/g)];
  if (triads.length > 3) {
    const at = position(post, triads[3]?.index ?? 0);
    out.push({
      path: post.path,
      ...at,
      level: "warn",
      rule: "threes",
      message: `${triads.length} lists of three. Use the number of items there actually are.`,
    });
  }

  let offset = 0;
  for (const paragraph of post.prose.split(/\n{2,}/)) {
    if (words(paragraph).length > 140) {
      out.push({
        path: post.path,
        ...position(post, offset + (paragraph.length - paragraph.trimStart().length)),
        level: "warn",
        rule: "long-paragraph",
        message: "Paragraph over 140 words. Split it where the idea changes.",
      });
    }
    offset += paragraph.length + 2;
  }

  const opening = sents[0];
  if (opening?.text.endsWith("?")) {
    out.push({
      path: post.path,
      ...position(post, opening.offset),
      level: "warn",
      rule: "question-opening",
      message: "The post opens with a question. Open with the fact instead.",
    });
  }

  const bold = [...post.body.matchAll(/\*\*[^*\n]+\*\*/g)].length;
  const total = words(post.prose).length;
  if (bold > 3 && bold > (total / 300) * 2) {
    out.push({
      path: post.path,
      line: post.bodyLine,
      column: 1,
      level: "warn",
      rule: "bold",
      message: `${bold} bold phrases in ${total} words. Bold at most twice per 300 words.`,
    });
  }

  // Pictures (docs/pictures.md): a long post with nothing to look at, and long
  // runs of paragraphs with nothing between them.
  if (total > 600 && !/!\[[^\]]*\]\(/.test(post.body)) {
    out.push({
      path: post.path,
      line: post.bodyLine,
      column: 1,
      level: "warn",
      rule: "no-picture",
      message: `${total} words and no picture in the text. Show the move, the levels or the screen the post talks about (docs/pictures.md).`,
    });
  }
  const source = post.body.split("\n");
  const plain = post.prose.split("\n");
  let run = 0;
  let runStart = 0;
  let flagged = false;
  let i = 0;
  while (i < source.length) {
    if ((source[i] ?? "").trim() === "") {
      i++;
      continue;
    }
    const start = i;
    while (i < source.length && (source[i] ?? "").trim() !== "") i++;
    // Headings, pictures, tables, lists, quotes and blocks all break a run.
    if (/^(?:#{1,6}\s|!\[|\||>|:{2,}|[-*+]\s|\d+[.)]\s|```|~~~|<)/.test((source[start] ?? "").trim())) {
      run = 0;
      flagged = false;
      continue;
    }
    if (run === 0) runStart = start;
    run += words(plain.slice(start, i).join(" ")).length;
    if (run > 400 && !flagged) {
      flagged = true;
      out.push({
        path: post.path,
        line: post.bodyLine + runStart,
        column: 1,
        level: "warn",
        rule: "text-wall",
        message:
          "Over 400 words of paragraphs in a row. Put a picture, a table or a heading where the reader needs a pause (docs/pictures.md).",
      });
    }
  }
}

function links(post: PostFile, out: Finding[]): void {
  const urls = [...post.body.matchAll(/https?:\/\/[^\s)>\]"]+/g)];
  for (const match of urls) {
    const url = match[0].replace(/[.,;:!?]+$/, "");
    const at = position(post, match.index ?? 0);
    for (const competitor of COMPETITOR_LINKS) {
      if (competitor.pattern.test(url)) {
        out.push({
          path: post.path,
          ...at,
          level: "error",
          rule: "competitor-link",
          message: `Never link to ${competitor.name}. Name them in plain text only (docs/claims.md).`,
          excerpt: url,
        });
      }
    }
    const invite = /(?:discord\.gg|discord(?:app)?\.com\/invite)\/([A-Za-z0-9-]+)/i.exec(url);
    if (invite && !OWN_INVITES.includes(invite[1] ?? "")) {
      out.push({
        path: post.path,
        ...at,
        level: "error",
        rule: "foreign-invite",
        message: "That Discord invite is not Axion's. Never link another server.",
        excerpt: url,
      });
    }
    if (/(?:discord\.gg|discord(?:app)?\.com\/invite)\/(?:money)\b/i.test(url)) {
      out.push({
        path: post.path,
        ...at,
        level: "error",
        rule: "wrong-invite",
        message: "The blog uses its own invite, https://discord.gg/xaNPncXatN, so its joins can be counted.",
        excerpt: url,
      });
    }
    if (/t\.me\//i.test(url)) {
      out.push({
        path: post.path,
        ...at,
        level: "warn",
        rule: "telegram-link",
        message: "A Telegram link. Make sure it is not a competitor's group.",
        excerpt: url,
      });
    }
    if (/cdn\.discordapp\.com|media\.discordapp\.net/i.test(url)) {
      out.push({
        path: post.path,
        ...at,
        level: "error",
        rule: "discord-image-link",
        message: "Discord image links expire. Download the picture into the post folder and link it from there.",
        excerpt: url,
      });
    }
  }
}

function frontmatter(post: PostFile, out: Finding[]): void {
  const folder = post.path.split(/[\\/]/).slice(-2, -1)[0] ?? "";
  if (RESERVED.has(folder)) {
    out.push({
      path: post.path,
      line: 1,
      column: 1,
      level: "error",
      rule: "reserved-slug",
      message: `"${folder}" is already a page on the blog. Rename the post folder.`,
    });
  }
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(folder)) {
    out.push({
      path: post.path,
      line: 1,
      column: 1,
      level: "error",
      rule: "slug-format",
      message: "The post folder is the address: lowercase words joined by hyphens, e.g. how-much-to-risk.",
    });
  }
  const sources = post.data.sources;
  if (!Array.isArray(sources) || sources.length === 0) {
    out.push({
      path: post.path,
      line: 1,
      column: 1,
      level: "error",
      rule: "sources",
      message: "No sources. Every post lists what it was researched from (docs/research.md).",
    });
  }
}

export function checkPost(path: string): Finding[] {
  const post = readPost(path);
  const out: Finding[] = [];
  scan(post, post.prose, PHRASES, out);
  scan(post, post.prose, [OPENERS], out);
  scan(post, post.prose, CLAIMS, out);
  scan(post, post.prose, [FIGURES, PRICES], out);
  scan(post, post.prose, FORMAT, out);
  scan(post, post.body, [EMOJI], out);
  scanField(post, "title", [...TITLE, ...PHRASES, ...CLAIMS, ...FORMAT, EMOJI], out);
  scanField(post, "description", [...PHRASES, ...CLAIMS, ...FORMAT, EMOJI], out);
  structure(post, out);
  links(post, out);
  frontmatter(post, out);
  return out.sort((a, b) => a.line - b.line || a.column - b.column);
}

export const POSTS_DIR = join("src", "content", "posts");

export function allPosts(): string[] {
  if (!existsSync(POSTS_DIR)) return [];
  return readdirSync(POSTS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => join(POSTS_DIR, entry.name, "index.md"))
    .filter((file) => existsSync(file));
}

export function stagedPosts(): string[] {
  const out = execFileSync("git", ["diff", "--cached", "--name-only", "--diff-filter=ACMR"], { encoding: "utf8" });
  return out
    .split("\n")
    .map((line) => line.trim())
    .filter((file) => /^src\/content\/posts\/[^/]+\/index\.md$/.test(file));
}

export function format(finding: Finding): string {
  const where = `${relative(process.cwd(), finding.path).split(sep).join("/")}:${finding.line}:${finding.column}`;
  const excerpt = finding.excerpt
    ? `  [${finding.excerpt.length > 60 ? `${finding.excerpt.slice(0, 57)}...` : finding.excerpt}]`
    : "";
  return `${where}  ${finding.level === "error" ? "ERROR" : "warn "}  ${finding.message}${excerpt}`;
}

function main(): void {
  const args = process.argv.slice(2);
  const files = args.includes("--staged") ? stagedPosts() : args.filter((a) => !a.startsWith("--"));
  const targets = files.length > 0 ? files : allPosts();
  let errors = 0;
  let warnings = 0;
  for (const file of targets) {
    for (const finding of checkPost(file)) {
      console.log(format(finding));
      if (finding.level === "error") errors++;
      else warnings++;
    }
  }
  console.log(
    `\nWriting check: ${targets.length} post(s), ${errors} error(s), ${warnings} warning(s).${errors > 0 ? " Fix the errors: see docs/writing.md and docs/claims.md." : ""}`,
  );
  process.exit(errors > 0 ? 1 : 0);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) main();
