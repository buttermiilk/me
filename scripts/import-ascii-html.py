#!/usr/bin/env python3
"""Import the colored magnifying-glass character art from img.html for Astro."""

from __future__ import annotations

import json
import re
from html.parser import HTMLParser
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "img.html"
OUTPUT = ROOT / "src/data/magnifierAscii.json"
COLOR = re.compile(r"(?:^|;)\s*color:\s*(#[0-9a-fA-F]{6})(?:;|$)")


class AsciiParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.rows: list[list[list[str]]] = [[]]
        self.colors: list[str | None] = [None]
        self.in_body = False

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag == "body":
            self.in_body = True
        elif self.in_body and tag == "span":
            style = dict(attrs).get("style") or ""
            match = COLOR.search(style)
            self.colors.append(match.group(1).lower() if match else self.colors[-1])
        elif self.in_body and tag == "br":
            self.rows.append([])

    def handle_endtag(self, tag: str) -> None:
        if tag == "span" and self.in_body:
            self.colors.pop()
        elif tag == "body":
            self.in_body = False

    def handle_data(self, data: str) -> None:
        if not self.in_body or not data:
            return
        characters = data.replace("\xa0", " ")
        color = self.colors[-1] or "#ebdbb2"
        row = self.rows[-1]
        if row and row[-1][0] == color:
            row[-1][1] += characters
        else:
            row.append([color, characters])


parser = AsciiParser()
parser.feed(SOURCE.read_text())
rows = [row for row in parser.rows if row]
widths = [sum(len(characters) for _, characters in row) for row in rows]
if len(rows) < 2 or max(widths) > 80:
    raise SystemExit(f"Unexpected ASCII dimensions: {len(rows)} rows, widths {min(widths)}–{max(widths)}")
OUTPUT.write_text(json.dumps(rows, separators=(",", ":"), ensure_ascii=False) + "\n")
print(f"Wrote {OUTPUT.relative_to(ROOT)} ({max(widths)} columns × {len(rows)} rows)")
