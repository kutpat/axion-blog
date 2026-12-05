import { visit } from "unist-util-visit";

/**
 * Three small jobs on the rendered post.
 *
 * 1. A picture alone in its paragraph, with a title, becomes a figure with a
 *    caption: `![alt](./chart.png "Caption")`.
 * 2. Links between blog pages get the preview base path in front, so they work
 *    in pull request previews as well as on blog.axioncrypto.net.
 * 3. Links that leave Axion get rel="noopener".
 */

interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

const ASTRO_IMAGE = "__ASTRO_IMAGE_";

function isBlank(node: HastNode): boolean {
  return node.type === "text" && (node.value ?? "").trim() === "";
}

/** Takes the title off an image, whether or not Astro has wrapped its properties yet. */
function takeTitle(image: HastNode): string | null {
  const props = image.properties ?? {};
  const wrapped = props[ASTRO_IMAGE];
  if (typeof wrapped === "string") {
    const inner = JSON.parse(wrapped) as Record<string, unknown>;
    if (typeof inner.title !== "string" || inner.title.trim() === "") return null;
    const title = inner.title;
    delete inner.title;
    props[ASTRO_IMAGE] = JSON.stringify(inner);
    return title;
  }
  if (typeof props.title !== "string" || props.title.trim() === "") return null;
  const title = props.title;
  delete props.title;
  return title;
}

export function rehypeAxion(options: { base?: string } = {}) {
  const base = (options.base ?? "/").replace(/\/+$/, "");

  return (tree: HastNode) => {
    visit(tree as never, "element", (raw: unknown) => {
      const node = raw as HastNode;

      if (node.tagName === "p" && node.children) {
        const content = node.children.filter((child) => !isBlank(child));
        const only = content[0];
        if (content.length === 1 && only?.type === "element" && only.tagName === "img") {
          const caption = takeTitle(only);
          if (caption) {
            node.tagName = "figure";
            node.children = [
              only,
              { type: "element", tagName: "figcaption", properties: {}, children: [{ type: "text", value: caption }] },
            ];
          }
        }
      }

      if (node.tagName === "a" && node.properties) {
        const target = node.properties.href;
        if (typeof target !== "string") return;
        if (base && target.startsWith("/") && !target.startsWith("//") && !target.startsWith(`${base}/`)) {
          node.properties.href = `${base}${target}`;
        }
        if (/^https?:\/\//.test(target) && !/^https:\/\/(blog\.)?axioncrypto\.net(\/|$)/.test(target)) {
          node.properties.rel = ["noopener"];
        }
      }
    });
  };
}
