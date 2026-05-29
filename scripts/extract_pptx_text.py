#!/usr/bin/env python3
import re
import sys
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET

NS = {"a": "http://schemas.openxmlformats.org/drawingml/2006/main"}


def slide_number(name: str) -> int:
    match = re.search(r"slide(\d+)\.xml$", name)
    return int(match.group(1)) if match else 0


def extract_text(xml_bytes: bytes) -> list[str]:
    try:
        root = ET.fromstring(xml_bytes)
    except ET.ParseError:
        return []
    lines = []
    for paragraph in root.findall(".//a:p", NS):
        runs = [node.text or "" for node in paragraph.findall(".//a:t", NS)]
        line = "".join(runs).strip()
        if line:
            lines.append(line)
    return lines


def extract_deck(path: Path) -> str:
    out = [f"# {path.name}", ""]
    with zipfile.ZipFile(path) as archive:
        slide_names = sorted(
            [
                name
                for name in archive.namelist()
                if name.startswith("ppt/slides/slide") and name.endswith(".xml")
            ],
            key=slide_number,
        )
        for name in slide_names:
            lines = extract_text(archive.read(name))
            out.append(f"## Slide {slide_number(name)}")
            out.extend(f"- {line}" for line in lines)
            if not lines:
                out.append("- [no extracted text]")
            out.append("")
    return "\n".join(out)


def main() -> int:
    if len(sys.argv) < 3:
        print("Usage: extract_pptx_text.py OUT_DIR deck1.pptx [deck2.pptx ...]", file=sys.stderr)
        return 2
    out_dir = Path(sys.argv[1])
    out_dir.mkdir(parents=True, exist_ok=True)
    for raw in sys.argv[2:]:
        deck = Path(raw)
        text = extract_deck(deck)
        (out_dir / f"{deck.stem}.md").write_text(text, encoding="utf-8")
        print(f"{deck.name}: {text.count('## Slide ')} slides")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
