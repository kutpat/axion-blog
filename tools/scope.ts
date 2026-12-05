/**
 * CI only: says plainly when a pull request changes more than posts.
 *
 * A writer's pull request touches src/content/posts/ and src/content/authors/.
 * Anything else (layouts, tools, workflows, dependencies, the rules themselves)
 * is a code change and is reviewed as one: a change to the checker or a
 * workflow is how the guardrails would be switched off. This never fails the
 * run; it makes the difference impossible to miss in the summary.
 */
import { execFileSync } from "node:child_process";
import { appendFileSync } from "node:fs";

const base = process.env.BASE_REF ?? "origin/main";
const changed = execFileSync("git", ["diff", "--name-only", `${base}...HEAD`], { encoding: "utf8" })
  .split("\n")
  .map((line) => line.trim())
  .filter(Boolean);

const lane = /^src\/content\/(?:posts|authors)\//;
const outside = changed.filter((file) => !lane.test(file));

const summary = process.env.GITHUB_STEP_SUMMARY;
if (outside.length === 0) {
  console.log(`Content only: ${changed.length} file(s) under src/content/.`);
  if (summary) appendFileSync(summary, "### Scope\nContent only. Posts and authors, nothing else.\n");
} else {
  console.log(
    `::warning title=Code change::This pull request changes ${outside.length} file(s) outside posts and authors.`,
  );
  for (const file of outside) console.log(`  ${file}`);
  if (summary) {
    appendFileSync(
      summary,
      `### Scope: code change\nThis pull request changes files outside posts and authors. Review it as code:\n\n${outside
        .map((file) => `- \`${file}\``)
        .join("\n")}\n`,
    );
  }
}
