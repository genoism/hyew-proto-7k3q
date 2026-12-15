#!/usr/bin/env python3
"""Pass 1 helper: pdftotext + page PNGs (and optional Hebrew line crops)."""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SOURCES = ROOT / "import-sources"


def first_pdf(d: Path) -> Path:
    pdfs = sorted(d.glob("*.pdf"))
    if not pdfs:
        raise FileNotFoundError(f"No PDF in {d}")
    return pdfs[0]


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--issue", type=int, required=True)
    ap.add_argument("--dpi", type=int, default=200, help="PNG resolution for page images")
    args = ap.parse_args()
    d = SOURCES / str(args.issue)
    if not d.is_dir():
        print(f"Missing {d}. Run fetch_kollel.py first.", file=sys.stderr)
        return 1
    pdf = first_pdf(d)
    layout = d / "pdftotext-layout.txt"
    raw = d / "pdftotext.txt"
    subprocess.check_call(["pdftotext", "-layout", str(pdf), str(layout)])
    subprocess.check_call(["pdftotext", str(pdf), str(raw)])
    # page-1.png, page-2.png, …
    prefix = d / "page"
    subprocess.check_call(["pdftoppm", "-png", "-r", str(args.dpi), str(pdf), str(prefix)])
    pages = sorted(d.glob("page-*.png"))
    info = subprocess.check_output(["pdfinfo", str(pdf)], text=True)
    (d / "pdfinfo.txt").write_text(info, encoding="utf-8")
    print(f"Extracted {pdf.name}: {len(pages)} page image(s) at {args.dpi} dpi")
    print("  ", layout)
    print("  ", raw)
    for p in pages:
        print("  ", p)
    print("IMPORTANT: transcribe from the page PNGs. pdftotext drops Hebrew letters.")
    meta_path = d / "source.json"
    if meta_path.exists():
        meta = json.loads(meta_path.read_text(encoding="utf-8"))
        meta["pages"] = [p.name for p in pages]
        meta_path.write_text(json.dumps(meta, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
