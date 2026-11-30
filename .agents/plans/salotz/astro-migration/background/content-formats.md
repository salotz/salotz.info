# Astro content body formats

Comparison for [Q1](../decisions.md).
Not a questionnaire.

Official local loaders for build-time collections (Astro docs, 2026):
Markdown, MDX, Markdoc, plus data files (YAML / TOML / JSON).
See [Content collections](https://docs.astro.build/en/guides/content-collections/),
[Markdown](https://docs.astro.build/en/guides/markdown-content/),
[`@astrojs/mdx`](https://docs.astro.build/en/guides/integrations-guide/mdx/),
[`@astrojs/markdoc`](https://docs.astro.build/en/guides/integrations-guide/markdoc/),
[Markdoc](https://markdoc.dev/docs/overview).

Frontmatter schema (Zod on the collection) is **orthogonal**.
It types metadata for every option below.
The choice here is the **body language**.

Existing Org posts want footnotes, source blocks, internal anchors, and
(from the Nikola plugin) macros for embeds.
Those are the features “plain Markdown plus random plugins” usually fakes poorly.

## Options that are first-class in Astro

### GitHub Flavored Markdown (`.md`)

Built in. No extra integration.
GFM already has tables, footnotes, strikethrough, task lists.

To grow it you add processor plugins (remark / rehype, or Astro’s newer Sätteri plugins).
That is the “ad hoc extensions” path: each callout, embed, or include is another plugin and a dialect nobody else shares.

Emacs: excellent (`markdown-mode`).

Use if posts stay close to CommonMark and components live only in page templates.

### Markdoc (`.mdoc`)

Official `@astrojs/markdoc`.
**Content-collections only** (not files dropped in `src/pages/`).
That is fine for this site: posts and pages should be collections anyway.

CommonMark plus `{% tag %}` / `{% /tag %}` and annotations.
Tags and nodes are **declared in `markdoc.config`** with typed attributes, then mapped to Astro components.
The document is data: parse, validate, transform.
No JavaScript in the post file.

Closest analogue to Org macros / structured blocks:

- `{% aside type="tip" %}…{% /aside %}` instead of a one-off HTML snippet
- `{% partial file="./_footer.mdoc" /%}` instead of `#+INCLUDE`
- `{% if $var %}…{% /if %}` without putting code in the article
- custom **nodes** (heading, image, blockquote) so even `##` and `![]()` can render Astro components
- functions in config (the old `{{{youtube(...)}}}` macros)

Stripe built it so documentation stays Markdown-readable and still has a real schema.
That is the opposite of “GFM plus whatever plugins we remembered.”

Cost:

- Emacs has no first-class Markdoc mode (treat as Markdown; tags are noisy)
- VS Code has an official language extension; Emacs would need a small mode or just live with `{% %}`
- You must register a tag before using it (that is the point)
- Slightly smaller ecosystem than MDX

### MDX (`.mdx`)

Official `@astrojs/mdx`.
Markdown plus JSX: import Astro or framework components **in the post**, use `{expressions}`.
Can also live as pages under `src/pages/`.

Maximum power: a post can be a program.
That is the limitation too — no document schema for the body, easy to sprawl, worse in Emacs than Markdoc even.

Use if you actually want to drop components and JS into articles without a tag registry.

## Mixed collections

A glob can load `**/*.{md,mdx,mdoc}`.
Do not start mixed.
Two body dialects in one blog is a long-term tax.
Pick one body language for posts; pages can be the same.

## Not first-class (do not pick for v1)

- Org as source of truth (Emacs/Pandoc on every build) — Q1 already rejects this
- AsciiDoc, reStructuredText, Djot, Typst — community or custom loaders only
- “Markdown with `remark-directive` callouts” — still plugin-dialect Markdown

## Lean

Given “convert once” and “plain Markdown with ad hoc extensions is limiting”:

**Markdoc** is the default to beat.
It keeps a Markdown-shaped file, gives you a real tag/node schema (the thing Org had that GFM does not), and stays inside Astro’s official path.

Choose **MDX** only if you want JSX in posts.
Choose **GFM** only if you are willing to keep bodies dumb and put richness in layouts.
