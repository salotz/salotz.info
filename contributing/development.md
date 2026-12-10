# Development

Happy path for the Astro site.

## Bootstrap

```sh
sh .bootstrap/host-tool-check   # git + mise on PATH
mise trust .                    # once per clone if mise asks
mise install                    # node, hk, pitchfork
mise run preload                # hk install + npm install
```

Prefer `mise run …` / `mise exec -- …` over assuming a pre-activated shell.

Home `~/.npm` is not used; npm cache is `.local/npm-cache` (gitignored).
Astro telemetry is disabled (`ASTRO_TELEMETRY_DISABLED`) so the CLI does not need `~/.config/astro`.

## Tasks

| Task | What |
| --- | --- |
| `mise run dev` | Foreground Astro dev server, published posts only, [http://127.0.0.1:61000/](http://127.0.0.1:61000/) |
| `mise run dev-drafts` | Same server with `SHOW_DRAFTS=1` |
| `mise run up` | Same as `dev`, as a Pitchfork daemon |
| `mise run down` | Stop that daemon |
| `mise run status` | Is the daemon up? |
| `mise run new-post -- "Title"` | Draft Markdoc post; see [content.md](./content.md) |
| `mise run build` | Static site into `dist/` |
| `mise run preview` | Serve the last `dist/` build |
| `mise run check` | hk whitespace / final-newline check |
| `mise run format` | hk fix those |

Do not enable Pitchfork shell auto-start. Agents do not start the daemon unless asked; they verify with `mise run build`. Prefer `mise run up` / `down` over raw `pitchfork` commands.

The Pitchfork namespace is the yerk replica id with `/` written as `.` (`personal.personal-website.master`), not the checkout folder name. Inside this tree, short ids still work (`dev`).

## Deploy

[`.github/workflows/ci.yml`](../.github/workflows/ci.yml) runs `npm ci` + `npm run build` (Node 24.20.0) on every branch and pull request. It never deploys.

[`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) is scheduled only on push to `master`.

One-time on the GitHub repo:

1. **Settings → Pages → Source = GitHub Actions**
2. **Settings → Environments → github-pages → Deployment branches** — allow `master` (it still says `gh-pages` from Nikola)

Custom domain is [`public/CNAME`](../public/CNAME) (`salotz.info`). Do not set an Astro `base` path.
Do not deploy from a local `ghp-import` or a `gh-pages` branch.

## Content

See [content.md](./content.md) for posts and drafts.
