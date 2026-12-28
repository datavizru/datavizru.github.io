"""Add handbook navigation, download links and the CSV files used in Help."""

import json
import sys
from collections import Counter
from pathlib import Path

import pymupdf


def build(source, destination):
    info = json.loads(source.with_suffix(".json").read_text(encoding="utf-8"))
    files = {f["name"]: f["content"].encode("utf-8") for f in info["files"]}
    expected = Counter((index, target) for index, target, *_ in info["links"])
    with pymupdf.open(source.with_suffix(".pdf")) as doc:
        if len(doc) != info["pages"]:
            raise ValueError("Unexpected extra page in the printed layout")
        doc.set_metadata({
            "title": info["title"], "author": "Vizdata (dataviz.ru)", "creator": "Vizdata"
        })
        doc.set_toc(info["toc"], collapse=1)
        for name, content in files.items():
            doc.embfile_add(name, content, filename=name)
        # Chromium measured these rectangles in CSS pixels. PDF uses 72 points per inch.
        for index, target, *bounds in info["links"]:
            rect = pymupdf.Rect(*(v * 72 / 96 for v in bounds))
            if isinstance(target, str):
                if not target.startswith("https://"):
                    raise ValueError(f"Unexpected external URL {target}")
                doc[index].insert_link({"kind": pymupdf.LINK_URI, "from": rect, "uri": target})
            else:
                doc[index].insert_link({
                    "kind": pymupdf.LINK_GOTO, "from": rect,
                    "page": target, "to": pymupdf.Point(0, 0)
                })
        doc.save(destination, garbage=4, deflate=True)

    with pymupdf.open(destination) as doc:
        if {name: doc.embfile_get(name) for name in doc.embfile_names()} != files:
            raise ValueError("CSV attachments do not match the tables in Help")
        actual = Counter()
        for page in doc:
            text = page.get_text()
            if not text.strip() or "\ufffd" in text:
                raise ValueError(f"Missing text on page {page.number + 1}")
            for link in page.get_links():
                if link["kind"] == pymupdf.LINK_URI:
                    target = link["uri"]
                elif link["kind"] == pymupdf.LINK_GOTO and 0 <= link["page"] < len(doc):
                    target = link["page"]
                else:
                    raise ValueError(f"Bad link on page {page.number + 1}")
                actual[page.number, target] += 1
            for x0, y0, x1, y1, word, *_ in page.get_text("words"):
                if min(x0, page.rect.width - x1) < 28 or min(y0, page.rect.height - y1) < 15:
                    raise ValueError(f"Check margins on page {page.number + 1} near {word!r}")
        if actual != expected:
            raise ValueError("Some link destinations changed")
        print(f"{destination.name}: {len(doc)} pages, {len(doc.get_toc())} bookmarks, "
              f"{sum(actual.values())} links, {len(files)} CSV files")


if __name__ == "__main__":
    build(Path(sys.argv[1]), Path(sys.argv[2]))
