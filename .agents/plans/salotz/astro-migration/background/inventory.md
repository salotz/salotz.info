# Current site inventory

Factual snapshot for conversion.
Not a questionnaire.

Site: [https://salotz.info/](https://salotz.info/)
Generator: Nikola, theme `bootblog4`, pretty URLs, timezone `America/New_York`
Remote: `git@github.com:salotz/salotz.info.git`
Replica: [yerk://personal/personal-website/master](yerk://personal/personal-website/master)

## Pages

| Source | Slug / URL | Format |
| --- | --- | --- |
| [pages/about_me.md](../../../../../pages/about_me.md) | `index` → `/` | Markdown + `.meta` |
| [pages/software.org](../../../../../pages/software.org) | `/pages/software/` | Org + `.meta` |
| [pages/portfolio.md](../../../../../pages/portfolio.md) | `/pages/portfolio/` | Markdown + `.meta` |

Nav also lists Blog (`/blog/`), Tags (`/categories/`), RSS (`/rss.xml`).

## Published posts

Destination prefix `/posts/<slug>/`. Index at `/blog/`.

| Source | Slug | Date | Notes |
| --- | --- | --- | --- |
| [posts/blog_launch.org](../../../../../posts/blog_launch.org) | `blog_launch` | 2020-04-10 | Org; talks about choosing Nikola |
| [posts/sitx_wepy_talk.org](../../../../../posts/sitx_wepy_talk.org) | `sitx_wepy_talk` | 2020-12-09 | Org; `link` metadata to GitLab; comments via Sourcehut list |
| [posts/runit_snooze.org](../../../../../posts/runit_snooze.org) | `runit_snooze` | 2020-10-23 | Org; longest post; footnotes, source blocks, internal anchors |
| [posts/demos.md](../../../../../posts/demos.md) | `demos` | 2022-11-27 | Markdown; Nikola `link://` URLs |
| [posts/on-git-hook-managers.md](../../../../../posts/on-git-hook-managers.md) | `on-git-hook-managers` | 2022-12-17 | Markdown; `devto = "true"` |

All current posts use `type = "text"`.
README also documents `type = "micro"` (unused in published files).

## Drafts

Not in the Nikola `POSTS` glob (`draft-posts/`).

| Source | Notes |
| --- | --- |
| [draft-posts/love-at-first-scope.org](../../../../../draft-posts/love-at-first-scope.org) | Org + `.meta`; incomplete |
| [draft-posts/unit-vs-code-coverage.md](../../../../../draft-posts/unit-vs-code-coverage.md) | Markdown only, no `.meta`; stub |

## Static / demos

| Path | Role |
| --- | --- |
| [files/CNAME](../../../../../files/CNAME) | `salotz.info` |
| [resources/](../../../../../resources/) | `cv.pdf`, `resume.pdf`, `thesis.pdf` → `/resources/` |
| [demos/godot-2d-creeps.md](../../../../../demos/godot-2d-creeps.md) | Demo page |
| [demos/godot-2d-creeps/](../../../../../demos/godot-2d-creeps/) | Godot HTML5 export (`creeps.html`, wasm, pck, …) |

No `images/` tree in this checkout.

## Metadata shape (Nikola TOML in `.meta`)

```toml
title = "…"
slug = "…"
date = "2020-10-23 11:16:36 UTC-04:00"
tags = "tagA, tagB"
link = ""
description = ""
type = "text"
# optional: devto = "true"
```

`ONE_FILE_POSTS = False`.
Astro target (if Q1 option 1): the same fields in YAML frontmatter on the content file, `tags` as a list, `draft` boolean instead of a separate folder.

## Link dialects to rewrite

- Markdown: `link:///resources/resume.pdf`, `link://slug/portfolio`, `link:///demos/godot-2d-creeps`
- Org: `[[https://…][label]]`, `[[#solution][section]]`, footnotes `[fn:1]`
- About Me resume/CV use `link:///resources/…`

## Tooling that goes away with Nikola

- `conf.py`, `plugins/orgmode`, `plugins/devto`
- `Makefile` bootstrap via `pipx install Nikola[extras]`
- `nikola new_post`, `nikola auto`, `nikola github_deploy`
- Emacs requirement for Org compilation
