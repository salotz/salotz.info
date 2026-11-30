# personal-website

Static site for [https://salotz.info/](https://salotz.info/).
Replica: [yerk://personal/personal-website/master](yerk://personal/personal-website/master).

## Guidelines

This project follows [salotz/agent-guidelines](https://github.com/salotz/agent-guidelines).

- Shared baseline: `shared/generic-agent-guidelines.md`
- Layout: salotz RFC 22; host paths RFC 23/24
- Tooling: `contributing/development.md`
- Work process: plan-execute under `.agents/plans/salotz/`

## Layout (short)

| Path | Role |
| --- | --- |
| `src/` | Astro app (pages, content collections, components) |
| `src/content/blog/` | Markdoc posts |
| `src/content/software/` | Section pages (tile index) |
| `src/content/pages/about.mdoc` | Home body |
| `public/` | Static files copied as-is |
| `contributing/` | How to bootstrap, preview, and add content |
| `.agents/plans/salotz/` | Current migration plan |

Do not start long-running preview servers unless the operator asks. Verify with `mise run build`.
If a preview daemon is requested: `mise run up` / `down` / `status` (not `nohup`, not raw `pitchfork`). Foreground remains `mise run dev`.
Production deploy is GitHub Actions → Pages (`.github/workflows/deploy.yml`). Do not start that from here.
