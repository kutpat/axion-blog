/**
 * Claude Code hook: after every edit to a post, run the writing check on it.
 *
 * Errors go back to Claude as blocking feedback (exit 2, on stderr), so it
 * fixes them before moving on. Warnings go back as context for it to weigh.
 * Edits to anything that is not a post pass through untouched.
 */
import { existsSync, readFileSync } from "node:fs";
import { relative, sep } from "node:path";
import { checkPost, format } from "./check-writing.ts";

interface HookInput {
  tool_input?: { file_path?: string };
  cwd?: string;
}

let input: HookInput = {};
try {
  input = JSON.parse(readFileSync(0, "utf8")) as HookInput;
} catch {
  process.exit(0);
}

const file = input.tool_input?.file_path;
if (!file || !existsSync(file)) process.exit(0);

const rel = relative(input.cwd ?? process.cwd(), file)
  .split(sep)
  .join("/");
if (!/^src\/content\/posts\/[^/]+\/index\.md$/.test(rel)) process.exit(0);

const findings = checkPost(file);
const errors = findings.filter((finding) => finding.level === "error");
const warnings = findings.filter((finding) => finding.level === "warn");

if (errors.length > 0) {
  process.stderr.write(
    `The writing check found ${errors.length} error(s) in ${rel}. Fix every one before continuing (docs/writing.md, docs/claims.md):\n${errors.map(format).join("\n")}\n`,
  );
  process.exit(2);
}

if (warnings.length > 0) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PostToolUse",
        additionalContext: `Writing check warnings for ${rel}. Judge each one; fix it unless there is a real reason not to:\n${warnings.map(format).join("\n")}`,
      },
    }),
  );
}
process.exit(0);
