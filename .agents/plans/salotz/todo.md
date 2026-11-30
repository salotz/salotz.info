# salotz plans

Plan-execute process:
[New work](https://github.com/salotz/agent-guidelines/blob/master/content/personal/work-processes/new-work.md).

## In Progress

### astro-migration

Migrate existing content and the authoring/deploy workflow to Astro.
Nikola sources and Dev.to plugin are gone from the working tree.
Plan: [./astro-migration/](./astro-migration/). Remaining: verify, Pages CI, plan close-out.

## Backlog

### static-site guidelines

After the Astro migration, extract reusable static-site guidance into
[agent-guidelines](https://github.com/salotz/agent-guidelines).
There are no web-project guidelines yet.
Spawn context: capture content collections, URL policy, authoring commands,
and deploy shape from this migration; do not invent a stack before the site
is actually built.

### visual identity

Custom look for [salotz.info](https://salotz.info/) beyond a starter theme.
Came out of astro-migration.
Spawn only after content and authoring work on the live Astro site.

### dev.to cross-post

Replace the Nikola `devto` plugin.
Not needed to cut over the static site.
Do not copy `devto.json` into a new tree; that file currently holds a
committed API token that should be rotated and removed from the working tree.
