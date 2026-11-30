# Checklist

Execute one phase at a time after phase 0 is locked.
Do not stage git changes unless asked.
After a phase: draft commit message, how to test, truncated test output.

## Phase 0 — Lock decisions

- [x] Operator accepts or edits [decisions.md](./decisions.md) (Q1–Q5)
- [x] Agent locks statuses and only then starts phase 1

## Phase 1 — Scaffold Astro beside Nikola

- [x] Add project tooling per generic project template: `mise`, `.bootstrap/`, RFC 22/`AGENTS.md` stubs, `contributing/`
- [x] `npm` Astro app, static output, content collections enabled
- [x] Official Astro `blog` starter (Q3)
- [x] Keep Nikola sources working until phase 4; do not delete `conf.py` yet
- [x] `mise run dev` and `mise run build` documented
- [x] Operator runs preview themselves (agents do not start `mise run dev`)

Last run: Q1 corrected to Markdoc. `mise run build` → 7 pages. Posts are `.mdoc`.
Agent-started preview on :4321 was stopped.

## Phase 2 — Migrate content

- [x] Collections and routes per Q2 (clean `/`, `/software/`, `/portfolio/`, `/blog/<slug>/`)
- [x] Convert pages: About Me, software, portfolio
- [x] Convert published posts except `blog_launch` (dropped); also dropped `demos` (Godot-only)
- [x] Convert drafts as unpublished (`draft: true`)
- [x] Copy `public/`: CNAME, `resources/*.pdf` — **not** the Godot demo (dropped)
- [x] Rewrite Nikola/Org links, footnotes, source blocks (LLM conversion; Pandoc allowed)
- [x] RSS if we keep a feed

Last run: `mise run build` → `/`, `/software/`, `/portfolio/`, `/blog/` (3 published posts), `/rss.xml`, PDFs + CNAME. Drafts omitted from production. Preview not started.

## Phase 3 — Authoring workflow

- [x] `mise run new-post` (title → slug, date, empty description/tags, `draft: true`)
- [x] One-file Markdoc (`.mdoc`) + YAML frontmatter (no `.meta`)
- [x] Document in `contributing/` (content.md + development.md)
- [x] Do not restore `nikola new_post` or two-file metadata

## Phase 4 — Verify, deploy, cut over

- [ ] Local build; spot-check migrated pages
- [ ] Link check on the output
- [x] Deploy per Q4 (Pages from CI) — workflow added; operator still flips repo Pages source to GitHub Actions and pushes
- [x] Remove all Dev.to junk (`devto.json`, plugin, metadata)
- [x] Remove Nikola (`conf.py`, plugins, demo tree, Blog Launch, pages/posts/draft-posts)
- [ ] Close-out: promote lasting choices to `design/decisions/` (or equivalent); do not cite plan `Q*` ids in product docs
- [ ] Delete this plan folder only after the operator confirms landing docs are enough

Last run: Nikola tree and `devto.json` deleted from the working tree (still in git history). `mise run build` after removal. Pages CI not started.
