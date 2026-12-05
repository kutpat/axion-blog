/**
 * Runs before every commit (installed by `pnpm install`), whichever agent or
 * person makes the commit: the writing check on staged posts, and the picture
 * check on the folders they live in. CI runs everything again.
 */
import { execFileSync } from "node:child_process";
import { dirname } from "node:path";
import { checkFolder } from "./check-images.ts";
import { checkPost, format } from "./check-writing.ts";

const staged = execFileSync("git", ["diff", "--cached", "--name-only", "--diff-filter=ACMR"], { encoding: "utf8" })
  .split("\n")
  .map((line) => line.trim())
  .filter(Boolean);

const posts = staged.filter((file) => /^src\/content\/posts\/[^/]+\/index\.md$/.test(file));
const folders = new Set(
  staged
    .filter((file) => /^src\/content\/posts\/[^/]+\//.test(file))
    .map((file) => file.split("/").slice(0, 4).join("/")),
);
for (const post of posts) folders.add(dirname(post));

let errors = 0;
for (const post of posts) {
  for (const finding of checkPost(post)) {
    console.log(format(finding));
    if (finding.level === "error") errors++;
  }
}
for (const folder of folders) {
  for (const finding of await checkFolder(folder)) {
    console.log(`${finding.path}  ${finding.level === "error" ? "ERROR" : "warn "}  ${finding.message}`);
    if (finding.level === "error") errors++;
  }
}

if (errors > 0) {
  console.log(
    `\nCommit stopped: ${errors} error(s). Fix them (docs/writing.md, docs/claims.md, docs/design.md) and commit again.`,
  );
  process.exit(1);
}
