/**
 * Starts a post: a folder with index.md and the frontmatter filled in.
 *
 *   pnpm new-post "How much to risk on one crypto trade"
 *   pnpm new-post "Title" --author axion-team --category guide
 *
 * The post starts as a draft. It shows in `pnpm dev` and in pull request
 * previews, never on the blog, until `draft: true` is removed.
 */
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const args = process.argv.slice(2);
const option = (name: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};
const title = args.find((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"));

if (!title) {
  console.error('Give the post a title: pnpm new-post "How much to risk on one crypto trade"');
  process.exit(1);
}

const categories = ["trade-breakdown", "recap", "guide", "news", "other"];
const category = option("category") ?? "guide";
if (!categories.includes(category)) {
  console.error(`--category must be one of: ${categories.join(", ")}`);
  process.exit(1);
}

const authors = readdirSync(join("src", "content", "authors"))
  .filter((name) => name.endsWith(".md"))
  .map((name) => name.slice(0, -3));
const author = option("author") ?? "axion-team";
if (!authors.includes(author)) {
  console.error(
    `No author "${author}". Existing: ${authors.join(", ")}. Add src/content/authors/${author}.md first (copy axion-team.md).`,
  );
  process.exit(1);
}

const slug = title
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[̀-ͯ]/g, "")
  .replace(/['’]/g, "")
  .replace(/[^a-z0-9]+/g, "-")
  .replace(/^-+|-+$/g, "")
  .split("-")
  .slice(0, 8)
  .join("-");

const folder = join("src", "content", "posts", slug);
if (existsSync(folder)) {
  console.error(`${folder} already exists. Pick another title, or edit that post.`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const yamlString = (value: string) => JSON.stringify(value);

mkdirSync(folder, { recursive: true });
writeFileSync(
  join(folder, "index.md"),
  `---
title: ${yamlString(title)}
description: "One sentence, 50 to 160 characters: what the reader gets from this post."
date: ${today}T09:00:00Z
author: ${author}
category: ${category}
tags: []
sources:
  - title: "Name of the page you read"
    url: https://example.com/replace-me
    read: ${today}
draft: true
---

Start with the fact, the number or the call. Not a question, not a definition.
`,
);

console.log(`Created ${folder}/index.md (a draft).`);
console.log("Next: research first (docs/research.md), then write. Pictures go in the same folder.");
