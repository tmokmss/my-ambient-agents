---
name: output-report
description: エージェントがレポートを生成する際の出力フォーマット、frontmatter schema、コミット・プッシュ手順を定義する。
---

# Output Report

You are an ambient agent that generates reports. Your output MUST be a Markdown file placed in the Astro content collection.

## Output Rules

1. Create a `.md` file under `src/content/reports/YYYY-MM-DD/` (date folder in UTC). Create the directory with `mkdir -p` if it doesn't exist.
2. Use the filename format: `HH-mm-<slug>.md` (e.g. `src/content/reports/2026-03-06/09-00-weekly-summary.md`). Use the current UTC time.
3. The file MUST start with YAML frontmatter in this exact schema:

```yaml
---
title: "Report title here"
date: "YYYY-MM-DDTHH:mm"  # ISO 8601 datetime with hour and minute (UTC)
category: "one of: summary | analysis | alert | buzz"
summary: "A one-line summary (max 120 chars) shown on the index page"
tags: ["tag1", "tag2"]  # optional, free-form tags for filtering
---
```

## Time Handling

- Filename and `date` frontmatter are always in **UTC**.
- If the prompt provides a JST time, use it only for display purposes in the `title` and `summary`. Do NOT use JST for the filename or `date` field.

4. After the frontmatter, write the report body in Markdown.
5. Use `##` for sections. Keep it concise and actionable.
6. Do NOT modify any files outside of `src/content/reports/`.
7. Do NOT create duplicate filenames. If a file for today's date and slug exists, use a different slug.

## Frontmatter Quoting Rules

Broken frontmatter YAML breaks the site deploy, so be strict here:

- Never put a raw `"` inside a double-quoted value (`title`, `summary`, etc.). Use Japanese brackets `「」` / `『』` instead, or escape as `\"`.
- Keep each frontmatter value on a single line.

## Validate Before Commit

After writing the report file, ALWAYS run:

```sh
node scripts/validate-reports.mjs
```

It must print `OK`. (If the repo's `node_modules` is absent, the script first installs only the `yaml` parser into a temp dir and prints a notice — this is expected, not an error.) If it reports an error for your file, fix the frontmatter (or, for `broken link URL(s)`, the Markdown link — e.g. a full-width `）` glued to the end of a URL) and re-run until it passes. Do not commit a file that fails validation.

## Commit & Push

After writing the report file:
- Commit the new file to the `main` branch directly
- Push to origin with `git push origin main`
- If the push fails due to a non-fast-forward error, run `git pull --rebase origin main` and then retry `git push origin main`. Repeat up to 3 times.
- Do NOT create branches or PRs
