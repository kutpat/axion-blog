// @ts-check
import { unified } from "@astrojs/markdown-remark";
import { defineConfig } from "astro/config";
import remarkDirective from "remark-directive";
import { rehypeAxion } from "./src/lib/rehype-axion.ts";
import { remarkAxion } from "./src/lib/remark-axion.ts";

/**
 * Production builds live at the root of blog.axioncrypto.net. Pull request
 * previews live under kutpat.github.io/axion-blog/pr-preview/pr-<n>/, so the
 * preview workflow passes that path in BASE. Every internal link goes through
 * `href()` in src/lib/site.ts, which reads the same value.
 */
const base = process.env.BASE ?? "/";

export default defineConfig({
  site: "https://blog.axioncrypto.net",
  base,
  trailingSlash: "always",
  build: {
    format: "directory",
    // Styles go to files, never inline, so the server's CSP can stay strict.
    inlineStylesheets: "never",
  },
  // Static files and nothing else: the container that serves them runs no code.
  output: "static",
  // The floating developer toolbar covers the end of a post in local previews,
  // which is exactly where writers look last.
  devToolbar: { enabled: false },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkDirective, remarkAxion],
      rehypePlugins: [[rehypeAxion, { base }]],
      // Curly quotes and ellipses, but never dash conversion. SmartyPants turns
      // "--" into an em dash by default, which would put the one character the
      // style guide bans into posts whose source never contained it.
      smartypants: { dashes: false, quotes: true, ellipses: true, backticks: false },
    }),
  },
});
