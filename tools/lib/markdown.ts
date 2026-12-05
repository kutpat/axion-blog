/**
 * Reading a post for the checkers: the frontmatter, the body, and a "prose"
 * copy of the body in which everything that is not the writer's own sentences
 * is blanked out (code, link addresses, quotations, blockquotes, directive
 * markers). Blanking keeps every character's position, so a finding still
 * points at the right line.
 */
import { readFileSync } from "node:fs";
import { parse } from "yaml";

export interface PostFile {
  path: string;
  raw: string;
  data: Record<string, unknown>;
  /** The body as written. */
  body: string;
  /** The body with code, addresses, quotes and markers blanked out. */
  prose: string;
  /** Line number in the file where the body starts (1-based). */
  bodyLine: number;
}

function blank(text: string): string {
  return text.replace(/[^\n]/g, " ");
}

function replaceAll(text: string, pattern: RegExp, keep?: (match: string) => string): string {
  return text.replace(pattern, (match: string) => (keep ? keep(match) : blank(match)));
}

export function readPost(path: string): PostFile {
  const raw = readFileSync(path, "utf8").replace(/\r\n/g, "\n");
  let data: Record<string, unknown> = {};
  let body = raw;
  let bodyLine = 1;
  const front = /^---\n([\s\S]*?)\n---\n?/.exec(raw);
  if (front) {
    try {
      data = (parse(front[1] ?? "") as Record<string, unknown>) ?? {};
    } catch {
      data = {};
    }
    body = raw.slice(front[0].length);
    bodyLine = front[0].split("\n").length;
  }
  return { path, raw, data, body, prose: toProse(body), bodyLine };
}

/** The writer's own sentences only, everything else blanked in place. */
export function toProse(body: string): string {
  let text = body;
  // Fenced code blocks and HTML comments.
  text = replaceAll(text, /```[\s\S]*?```/g);
  text = replaceAll(text, /~~~[\s\S]*?~~~/g);
  text = replaceAll(text, /<!--[\s\S]*?-->/g);
  // Directive markers: ":::note", ":::risk[Label]", ":::" and "::figures{...}".
  text = replaceAll(text, /^:{2,}.*$/gm);
  // Blockquotes are other people's words.
  text = replaceAll(text, /^>.*$/gm);
  // Inline code.
  text = replaceAll(text, /`[^`\n]*`/g);
  // Image and link addresses, keeping the visible text: "](...)" blanked.
  text = replaceAll(text, /\]\([^)\n]*\)/g, (m) => `]${blank(m.slice(1))}`);
  // Bare addresses.
  text = replaceAll(text, /https?:\/\/[^\s)>\]]+/g);
  // Quotations: straight and curly double quotes. Quoting someone is the one
  // place a banned phrase may appear.
  text = replaceAll(text, /"[^"\n]{1,400}"/g);
  text = replaceAll(text, /“[^”\n]{1,400}”/g);
  // Table separator rows.
  text = replaceAll(text, /^\|?[\s:|-]+\|[\s:|-]*$/gm);
  return text;
}

/** 1-based line and column of an offset in the body, as a line of the whole file. */
export function position(post: PostFile, offset: number): { line: number; column: number } {
  const before = post.body.slice(0, offset);
  const lines = before.split("\n");
  return {
    line: post.bodyLine + lines.length - 1,
    column: (lines[lines.length - 1]?.length ?? 0) + 1,
  };
}

/** Lines of the body that are not inside a fenced code block, with their file line numbers. */
export function bodyLines(post: PostFile): { text: string; line: number }[] {
  const out: { text: string; line: number }[] = [];
  let fenced = false;
  post.body.split("\n").forEach((text, i) => {
    if (/^(```|~~~)/.test(text.trim())) {
      fenced = !fenced;
      return;
    }
    if (!fenced) out.push({ text, line: post.bodyLine + i });
  });
  return out;
}
