#!/usr/bin/env python3
"""Create a draft Markdoc post under src/content/blog/."""

from __future__ import annotations

import datetime as dt
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
BLOG = ROOT / "src" / "content" / "blog"


def slugify(title: str) -> str:
    s = title.strip().lower()
    s = re.sub(r"['’]", "", s)
    s = re.sub(r"[^a-z0-9]+", "-", s)
    return s.strip("-")


def yaml_string(value: str) -> str:
    if value == "" or any(c in value for c in ":#\"'[]{}\\\n"):
        escaped = value.replace("\\", "\\\\").replace('"', '\\"')
        return f'"{escaped}"'
    return value


def main(argv: list[str]) -> int:
    title = " ".join(argv[1:]).strip()
    if not title:
        print('usage: mise run new-post -- "Title"', file=sys.stderr)
        return 2

    slug = slugify(title)
    if not slug:
        print("could not make a slug from that title", file=sys.stderr)
        return 2

    path = BLOG / f"{slug}.mdoc"
    if path.exists():
        print(f"exists: {path}", file=sys.stderr)
        return 1

    now = dt.datetime.now().astimezone().replace(microsecond=0)
    body = (
        "---\n"
        f"title: {yaml_string(title)}\n"
        'description: ""\n'
        f"pubDate: {now.isoformat()}\n"
        "tags: []\n"
        "draft: true\n"
        "---\n"
        "\n"
    )
    path.write_text(body, encoding="utf-8")
    print(path.relative_to(ROOT))
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
