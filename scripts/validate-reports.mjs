#!/usr/bin/env node
// Validates the YAML frontmatter of all report files so that a single broken
// report cannot break the whole Astro build (= GitHub Pages deploy).
//
// Usage:
//   node scripts/validate-reports.mjs               # exit 1 if any report is invalid
//   node scripts/validate-reports.mjs --quarantine  # rename invalid reports to *.md.broken and exit 0
//
// Run by report agents before committing, and by deploy.yml (--quarantine) before `astro build`.
//
// In normal mode, reports that are new or modified in the git working tree (= the
// report the agent is about to commit) are also checked for broken Markdown link
// URLs, e.g. a full-width `）` from the surrounding Japanese text glued onto the URL.
// Already committed reports are not link-checked, so old reports can't block agents.

import { execSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";

const quarantine = process.argv.includes("--quarantine");

let YAML;
try {
  YAML = await import("yaml");
} catch {
  // Agent workflows don't run `npm ci`, so fetch the parser on demand.
  // Install ONLY `yaml` (zero dependencies) into an isolated temp dir: running
  // `npm install yaml` inside the repo would pull the whole project tree
  // (~340 packages incl. esbuild install scripts). The dir is reused across runs.
  const dir = join(tmpdir(), "ambient-agents-validate-deps");
  const req = createRequire(join(dir, "package.json"));
  if (!existsSync(join(dir, "node_modules", "yaml"))) {
    console.log("yaml package not found; installing it alone into a temp dir (expected in agent runs)...");
    mkdirSync(dir, { recursive: true });
    // Pin npm's project root to `dir` so it never walks up to another package.json.
    writeFileSync(join(dir, "package.json"), '{"private":true}\n');
    execSync("npm install --no-save --no-package-lock --no-audit --no-fund --loglevel=error yaml@^2", {
      cwd: dir,
      stdio: "inherit",
    });
  }
  YAML = req("yaml");
}

const REPORTS_DIR = "src/content/reports";
const files = readdirSync(REPORTS_DIR, { recursive: true })
  .filter((f) => f.endsWith(".md"))
  .map((f) => join(REPORTS_DIR, f))
  .sort();
const errors = [];

// CJK symbols/punctuation (、。「」【】 ...) and full-width forms (（）！，： ...) never
// appear in real URLs; they leak in from the Japanese text around the link.
const FULLWIDTH = /[\u3000-\u303F\uFF00-\uFFEF]/;

const pending = quarantine ? new Set() : pendingReports();

for (const file of files) {
  const error = validate(file) ?? (pending.has(file) ? checkLinks(file) : null);
  if (error) errors.push({ file, error });
}

// Report files that are untracked or modified in the git working tree.
function pendingReports() {
  try {
    const out = execSync(`git status --porcelain --untracked-files=all -- ${REPORTS_DIR}`, {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    });
    return new Set(
      out
        .split("\n")
        .filter((l) => l && !l.startsWith(" D") && !l.startsWith("D "))
        .map((l) => l.slice(3).replace(/^.* -> /, "").replace(/^"|"$/g, ""))
    );
  } catch {
    return new Set(); // not a git checkout: skip the link check
  }
}

function checkLinks(file) {
  const body = readFileSync(file, "utf8")
    .replace(/^---\r?\n[\s\S]*?\r?\n---/, "")
    .replace(/^(```|~~~)[\s\S]*?^\1/gm, "") // fenced code blocks
    .replace(/`[^`\n]*`/g, ""); // inline code
  const bad = [];
  for (const [, url] of body.matchAll(/\]\(([^)\s]*)/g)) {
    if (FULLWIDTH.test(url)) bad.push(`full-width character in URL: ${url}`);
    else if (!/^(https?:\/\/|\/|#)/.test(url)) bad.push(`URL must start with http:// or https://: ${url}`);
  }
  if (bad.length === 0) return null;
  return `broken link URL(s) — fix the Markdown link(s):\n    ${bad.join("\n    ")}`;
}

function validate(file) {
  const text = readFileSync(file, "utf8");
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---(\r?\n|$)/);
  if (!match) return "frontmatter block (--- ... ---) not found at the top of the file";

  let data;
  try {
    data = YAML.parse(match[1]);
  } catch (e) {
    return `invalid YAML: ${e.message.split("\n")[0]}`;
  }
  if (typeof data !== "object" || data === null) return "frontmatter is not a mapping";

  // Mirrors the zod schema in src/content.config.ts
  if (typeof data.title !== "string" || !data.title) return "title: required string";
  if (typeof data.date !== "string") return "date: required string (YYYY-MM-DDTHH:mm, UTC)";
  if (isNaN(new Date(data.date.endsWith("Z") ? data.date : data.date + "Z").getTime()))
    return `date: not a parseable datetime: ${JSON.stringify(data.date)}`;
  if (typeof data.category !== "string" || !data.category) return "category: required string";
  if (typeof data.summary !== "string" || !data.summary) return "summary: required string";
  if (data.tags !== undefined && (!Array.isArray(data.tags) || data.tags.some((t) => typeof t !== "string")))
    return "tags: must be an array of strings";
  return null;
}

if (errors.length === 0) {
  console.log(`OK: ${files.length} report(s) validated`);
  process.exit(0);
}

for (const { file, error } of errors) {
  if (quarantine) {
    renameSync(file, `${file}.broken`);
    // ::warning:: shows up as an annotation on the GitHub Actions run
    console.log(`::warning file=${file}::Skipped broken report (${error}). Fix its frontmatter to publish it.`);
  } else {
    console.error(`NG ${file}: ${error}`);
  }
}

if (quarantine) {
  console.log(`Quarantined ${errors.length} broken report(s); continuing build without them.`);
  process.exit(0);
}
console.error(`\n${errors.length} invalid report(s). Fix them before committing.`);
process.exit(1);
