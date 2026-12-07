#!/usr/bin/env python3
"""List or download Have You Ever Wondered PDFs from the Kollel site."""
from __future__ import annotations

import argparse
import json
import re
import ssl
import sys
import urllib.request
from pathlib import Path

KOLLEL_URL = "https://www.cincykollel.org/halacha-paper/"
UA = "HYEW-import/1 (https://genoism.github.io/hyew-proto-7k3q/)"
ROOT = Path(__file__).resolve().parents[2]
DATA_JS = ROOT / "js" / "data.js"
SOURCES = ROOT / "import-sources"


def get(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    ctx = ssl.create_default_context()
    with urllib.request.urlopen(req, context=ctx, timeout=60) as r:
        return r.read()


def parse_issues(html: str) -> list[dict]:
    """Parse issue cards from the Kollel archive HTML (first page)."""
    issues = []
    card_re = re.compile(
        r'<li class="issue-card">.*?</li>',
        re.S | re.I,
    )
    for card in card_re.findall(html):
        num = re.search(r'No\.\s*(\d+)', card)
        pdf = re.search(r'href="(https?://[^"]+\.pdf)"', card, re.I)
        date = re.search(r'<time datetime="(\d{4}-\d{2}-\d{2})"', card)
        he = re.search(r'<span lang="he"[^>]*>(.*?)</span>', card, re.S)
        if not (num and pdf):
            continue
        issues.append({
            "number": int(num.group(1)),
            "pdf": pdf.group(1),
            "date": date.group(1) if date else "",
            "hebrew_date": re.sub(r"<[^>]+>", "", he.group(1)).strip() if he else "",
        })
    # unique by number, first wins (canonical listing order)
    seen = set()
    out = []
    for it in issues:
        if it["number"] in seen:
            continue
        seen.add(it["number"])
        out.append(it)
    return out


def existing_ids() -> set[int]:
    text = DATA_JS.read_text(encoding="utf-8")
    return {int(n) for n in re.findall(r'\bnumber:\s*(\d+)', text)}


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    g = ap.add_mutually_exclusive_group(required=True)
    g.add_argument("--list", action="store_true", help="print issues found on the Kollel page")
    g.add_argument("--next", action="store_true", help="download the newest issue not already in data.js")
    g.add_argument("--issue", type=int, help="download a specific issue number")
    args = ap.parse_args()

    html = get(KOLLEL_URL).decode("utf-8", "replace")
    issues = parse_issues(html)
    if not issues:
        print("No issues parsed from", KOLLEL_URL, file=sys.stderr)
        return 1

    have = existing_ids()
    if args.list:
        print(f"{len(issues)} issues on the first Kollel page; {len(have)} numbers already in data.js")
        for it in issues:
            flag = "on-site" if it["number"] in have else "NEW"
            print(f"  {it['number']:4d}  {it['date']}  {it['hebrew_date']}  [{flag}]  {it['pdf']}")
        return 0

    pick = None
    if args.next:
        for it in issues:
            if it["number"] not in have:
                pick = it
                break
        if not pick:
            print("Every issue on the first Kollel page is already in data.js.")
            return 2
    else:
        for it in issues:
            if it["number"] == args.issue:
                pick = it
                break
        if not pick:
            print(f"Issue {args.issue} was not found on the first Kollel page.", file=sys.stderr)
            return 1

    dest_dir = SOURCES / str(pick["number"])
    dest_dir.mkdir(parents=True, exist_ok=True)
    filename = pick["pdf"].rstrip("/").split("/")[-1]
    dest = dest_dir / filename
    print(f"Downloading No. {pick['number']} → {dest}")
    dest.write_bytes(get(pick["pdf"]))
    meta = {
        "number": pick["number"],
        "kollel_date": pick["date"],
        "hebrew_date": pick["hebrew_date"],
        "pdf_url": pick["pdf"],
        "pdf_file": filename,
        "archive": KOLLEL_URL,
    }
    (dest_dir / "source.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Wrote", dest_dir / "source.json")
    print("Next: python3 tools/import_sheet/extract.py --issue", pick["number"])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
