# Astro content migration

Rough plan to move [yerk://personal/personal-website/master](yerk://personal/personal-website/master)
from Nikola to [Astro](https://astro.build/),
keeping the existing public content and replacing how new posts are added.

This plan does **not** include a custom visual identity, Dev.to cross-posting,
or writing new static-site guidelines.
Those are on the owner backlog in [../todo.md](../todo.md).

Process: [New work](https://github.com/salotz/agent-guidelines/blob/master/content/personal/work-processes/new-work.md).
Q&A lives only in [decisions.md](./decisions.md).
Execute queue: [checklist.md](./checklist.md).
Inventory: [background/inventory.md](./background/inventory.md).
Body formats: [background/content-formats.md](./background/content-formats.md).

## Goal

A static Astro site at [https://salotz.info/](https://salotz.info/) that:

- Publishes the current pages, posts, drafts (unpublished), PDFs, and the Godot demo
- Lets you add a post without Nikola (`new_post`, two-file `.meta`, Org plugin)
- Builds and deploys without `pipx` / `nikola github_deploy`

## Current work process (to replace)

From the old Nikola `README.org` and Makefile (removed from the working tree; still in git history):

1. `make bootstrap` — `pipx` Nikola plus plugins (`orgmode`, `devto`) and `ghp-import`
2. `make dev` — `nikola auto` on port 5544
3. `nikola new_post -2 -f orgmode -t "…"` — two-file post, TOML metadata in a `.meta` sibling
4. Edit Org or Markdown
5. `make deploy` — `nikola github_deploy` to `gh-pages` (`GITHUB_COMMIT_SOURCE = True`, which auto-commits the source branch)

## Target work process (sketch)

Exact commands land in `contributing/` during execution.
Shape:

1. `mise install` then `mise run preload` — project tools, not host-wide Nikola
2. `mise run dev` — Astro dev server
3. `mise run new-post -- "Title"` — one Markdoc (`.mdoc`) file with YAML frontmatter under a content collection (phase 3)
4. Edit that file (drafts via `draft: true`, not a separate `draft-posts/` tree)
5. Operator commits (no deploy-time auto-commit of source)
6. `mise run build` locally; production deploy via GitHub Pages from CI (unless [Q5](./decisions.md) says otherwise)

## Phase order

| Phase | What |
| --- | --- |
| 0 | Lock [decisions.md](./decisions.md) |
| 1 | Scaffold Astro + project tooling beside Nikola |
| 2 | Content collections, URL map, convert pages/posts/drafts, copy static files |
| 3 | Authoring workflow (`new-post`, drafts, contributing docs) |
| 4 | Verify, deploy path, remove Nikola, cut over |

Do not execute until phase 0 is locked and the operator says to go.

## Out of scope

- Rewriting bios / portfolio copy (stale tense is real; migrate as-is)
- Finishing draft posts
- Custom theme work
- Dev.to plugin replacement
- Comments (the Silicon Therapeutics post points at a Sourcehut list)
- Promoting durable architecture until close-out (`design/decisions/` then, not plan ids in product docs)
