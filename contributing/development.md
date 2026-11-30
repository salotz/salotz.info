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
| `mise run dev` | Foreground Astro dev server, published posts only, [http://127.0.0.1:4321/](http://127.0.0.1:4321/) |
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

## Content

See [content.md](./content.md) for posts and drafts.
