# Decisions

Open queue: edit **Answer** here, then say “decisions updated” or “go” in chat.
Do not create a side questionnaire.

| Id | Status | Need |
| --- | --- | --- |
| Q1 | locked | Authoring format after cutover |
| Q2 | locked | Public URL policy |
| Q3 | locked | How much “nice looking” is in this plan |
| Q4 | locked | Deploy mechanism |
| Q5 | locked | Dev.to |

---

## Q1: Authoring format

Status: locked

### Prompt

Convert once vs keep Org, and which Astro body language.

### Context

Convert once (not Org in the build). Body language is **Markdoc**, not GFM Markdown.
Operator corrected the agent’s misread of “markdowc” as Markdown.

### Answer

Convert once. Markdoc, not Markdown.
LLM conversion; Pandoc allowed as a helper.

### Notes

Body language: Markdoc (`.mdoc`) in content collections, YAML frontmatter, tags/nodes in `markdoc.config`.
Not Org in the build.
Not GFM `.md` or MDX as the post format.

---

## Q2: Public URLs

Status: locked

### Prompt

Keep today’s public paths, or allow a clean break?

### Context

Operator is not worried about exact path stability (personal site, not an indexed product).
Explicit drops: Godot demo, Blog Launch post.

### Answer

Not so worried about maintaining specific paths.
Remove the godot demo.
Remove the Blog Launch blog.

### Notes

Clean URL sketch for later phases (not bound to Nikola `/pages/` and `/posts/`):

- `/` — About Me
- `/software/`
- `/portfolio/`
- `/blog/` — index
- `/blog/<slug>/` — posts
- `/rss.xml` if we keep a feed
- `/resources/{cv,resume,thesis}.pdf`

Redirects from old paths only if they are cheap later; not a requirement.

---

## Q3: Look of the first Astro site

Status: locked

### Prompt

Starter theme vs custom design vs unstyled.

### Answer

Option 1.
Agent picks a sober starter during phase 1 unless the operator names one under Answer.
Custom identity stays on the owner backlog (`visual identity`).

### Notes

Phase 1 uses the official Astro `blog` template.

---

## Q4: Deploy

Status: locked

### Prompt

GitHub Actions Pages vs local `ghp-import` vs other.

### Answer

Option 1.
No deploy-time auto-commit of the source branch.
Thinking about changing the hosting provider, but not now.

### Notes

Phase 4: `astro build` in GitHub Actions → GitHub Pages.
Hosting-provider change is out of this plan.

---

## Q5: Dev.to token in the tree

Status: locked

### Prompt

Committed token in `devto.json`; plugin; post metadata.

### Answer

Remove all dev.to junk.

### Notes

Do not copy `devto.json`, the `devto` plugin, or `devto` frontmatter into the Astro tree.
Delete them at cutover (phase 4) or earlier if we touch those files.
Do not paste the token into plan files or chat.
Operator should still rotate the leaked token.

---

## Changelog

- 2026-11-25: opened Q1–Q5 with proposed answers (plan created).
- 2026-11-25: Q1 split convert-once vs body language; comparison in background/content-formats.md.
- 2026-11-25: restored Q1 prompt/context after accidental overwrite.
- 2026-11-25: operator answers; locked Q1–Q5 (Markdown once; flexible URLs; drop Godot + Blog Launch; official blog starter; Actions Pages later; remove all Dev.to).
- 2026-11-25: Q1 corrected — Markdoc, not GFM Markdown.
