# Adding content

Posts are one Markdoc file with YAML frontmatter.

## New post

```sh
mise run new-post -- "Title of the post"
```

Creates `src/content/blog/<slug>.mdoc` with today's date, empty description/tags, and `draft: true`.

Edit that file. Schema is in `src/content.config.ts`; tags/nodes in `markdoc.config.mjs`.

Drafts are **not** in `mise run dev` or `mise run build`. To preview drafts:

```sh
mise run dev-drafts
# or: SHOW_DRAFTS=1 mise run dev
```

Set `draft: false` when the post should ship.

## Pages and sections

| Collection | Path | URL |
| --- | --- | --- |
| About | `src/content/pages/about.mdoc` | `/` |
| Consulting | `src/content/pages/consulting.mdoc` | `/consulting/` |
| Software | `src/content/software/*.mdoc` | `/software/<slug>/` |

Software's index is a tile list generated from frontmatter `title`, `description`, and `order`. Add a new `.mdoc` file in the collection to get a tile and a page.

A Research section may replace the old Portfolio page later. Do not add `/portfolio/` back unless asked.

## Preview / build

| Command | What |
| --- | --- |
| `mise run dev` | Foreground hot reload, published posts only |
| `mise run dev-drafts` | Same, including drafts |
| `mise run up` | Named daemon for the published-only server |
| `mise run down` | Stop that daemon |
| `mise run build` | Static `dist/` (no drafts unless `SHOW_DRAFTS=1`) |
