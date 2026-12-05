import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SKIP, visit } from "unist-util-visit";

/**
 * The three blocks a post can use beyond plain Markdown, and nothing else.
 *
 *   :::note            a boxed aside
 *   :::risk            a boxed aside about risk
 *   ::figures{snapshot=2026-12-05 window=30}
 *                      Axion's published performance for one window, read from a
 *                      snapshot file, with wins and losses side by side (5.112)
 *
 * An unknown block fails the build with its line number, so a typo cannot ship
 * as stray text. A colon inside ordinary text ("ratio:2") is put back exactly as
 * written: remark-directive reads those as directives, and prose is not code.
 */

// Minimal shapes. The mdast types are not a direct dependency, and these
// plugins only touch a handful of fields.
interface MdNode {
  type: string;
  name?: string;
  value?: string;
  attributes?: Record<string, string | null | undefined> | null;
  children?: MdNode[];
  data?: Record<string, unknown>;
}

interface VFileLike {
  fail(reason: string, place?: unknown): never;
}

const ASIDES: Record<string, string> = { note: "Note", risk: "Risk" };

function textOf(node: MdNode): string {
  if (typeof node.value === "string") return node.value;
  return (node.children ?? []).map(textOf).join("");
}

interface Window {
  window_days: number;
  closed_calls: number;
  wins: number;
  losses: number;
  breakevens: number;
  win_rate_pct: number;
  cumulative_r: number;
  max_drawdown_r: number;
}

interface Snapshot {
  read_at: string;
  source: string;
  figures: { windows: Window[] };
}

const DAY = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function signed(value: number, digits: number): string {
  const fixed = Math.abs(value).toFixed(digits);
  if (value > 0) return `+${fixed}`;
  if (value < 0) return `-${fixed}`;
  return fixed;
}

function element(tagName: string, className: string | null, children: unknown[]): unknown {
  return {
    type: "element",
    tagName,
    properties: className ? { className: [className] } : {},
    children,
  };
}

function text(value: string): unknown {
  return { type: "text", value };
}

function figuresBlock(node: MdNode, file: VFileLike): void {
  const snapshot = node.attributes?.snapshot ?? "";
  const windowDays = Number(node.attributes?.window ?? "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(snapshot)) {
    file.fail('::figures needs snapshot="YYYY-MM-DD", the date of a file in src/data/figures/', node);
  }
  let doc: Snapshot;
  try {
    doc = JSON.parse(readFileSync(join(process.cwd(), "src", "data", "figures", `${snapshot}.json`), "utf8"));
  } catch {
    file.fail(`No snapshot src/data/figures/${snapshot}.json. Run: pnpm figures`, node);
  }
  const w = doc.figures.windows.find((candidate) => candidate.window_days === windowDays);
  if (!w) {
    const known = doc.figures.windows.map((candidate) => candidate.window_days).join(", ");
    file.fail(`::figures window=${windowDays} is not in that snapshot. It has: ${known}`, node);
  }
  const readOn = DAY.format(new Date(doc.read_at));

  const cell = (label: string, value: string, tone: string | null) =>
    element("div", null, [element("dt", null, [text(label)]), element("dd", tone, [text(value)])]);

  node.data = {
    hName: "aside",
    hProperties: { className: ["figures"], ariaLabel: "Axion performance figures" },
    hChildren: [
      element("p", "figures-head", [text(`Axion's published calls, ${windowDays} days to ${readOn}`)]),
      element("dl", "figures-grid", [
        cell("Closed calls", String(w.closed_calls), null),
        cell("Wins", String(w.wins), "pos"),
        cell("Losses", String(w.losses), "neg"),
        cell("Breakeven", String(w.breakevens), null),
        cell("Win rate", `${w.win_rate_pct.toFixed(1)}%`, null),
        cell("Total", `${signed(w.cumulative_r, 1)}R`, w.cumulative_r < 0 ? "neg" : "pos"),
        cell("Worst drawdown", `${signed(w.max_drawdown_r, 1)}R`, "neg"),
      ]),
      element("p", "figures-note", [
        text(
          "Signal performance, not account returns. R is a call's result in units of the risk it planned to take. Read from ",
        ),
        {
          type: "element",
          tagName: "a",
          properties: { href: "https://axioncrypto.net/performance" },
          children: [text("axioncrypto.net/performance")],
        },
        text(` on ${readOn}.`),
      ]),
    ],
  };
  node.children = [];
}

export function remarkAxion() {
  // `unknown` parameters: the plugin type expects mdast's own Root, which is not
  // a direct dependency here. The nodes are read through MdNode below.
  return (tree: unknown, vfile: unknown) => {
    const file = vfile as VFileLike;
    visit(tree as never, (raw: unknown, index?: number, parent?: unknown) => {
      const node = raw as MdNode;
      const holder = parent as MdNode | undefined;

      if (node.type === "containerDirective") {
        const kind = node.name ?? "";
        const fallback = ASIDES[kind];
        if (!fallback) {
          file.fail(`Unknown block ":::${kind}". Posts may use :::note and :::risk.`, node);
        }
        const children = node.children ?? [];
        let label = fallback;
        const first = children[0];
        if (first?.type === "paragraph" && (first.data as { directiveLabel?: boolean } | undefined)?.directiveLabel) {
          label = textOf(first);
          children.shift();
        }
        children.unshift({
          type: "paragraph",
          data: { hProperties: { className: ["callout-label"] } },
          children: [{ type: "text", value: label }],
        });
        node.children = children;
        node.data = { hName: "aside", hProperties: { className: ["callout", `callout-${kind}`] } };
        return;
      }

      if (node.type === "leafDirective") {
        if (node.name !== "figures") {
          file.fail(`Unknown block "::${node.name}". The only one is ::figures{snapshot=... window=...}.`, node);
        }
        figuresBlock(node, file);
        return SKIP;
      }

      if (node.type === "textDirective" && holder?.children && typeof index === "number") {
        const label = node.children?.length ? `[${textOf(node)}]` : "";
        holder.children.splice(index, 1, { type: "text", value: `:${node.name}${label}` });
        return [SKIP, index];
      }

      return undefined;
    });
  };
}
