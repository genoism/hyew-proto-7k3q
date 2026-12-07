#!/usr/bin/env python3
"""Pass 2 helper: extract rendered sheet text and compare with pdftotext.

The written report is a starting point only. A visual, word-by-word check
against the PDF page images (English and Hebrew) is still required.
"""
from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
SOURCES = ROOT / "import-sources"


def tokens(text: str) -> list[str]:
    text = text.replace("\u00ad", "")  # soft hyphen
    # split on whitespace and common punctuation, keep Hebrew/Latin runs
    return [t for t in re.findall(r"[A-Za-z0-9'’“”…½‐-]+|[\u0590-\u05FF]+", text) if t]


def normalize(text: str) -> str:
    text = text.replace("\u00a0", " ")
    text = re.sub(r"[ \t]+", " ", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    return text.strip()


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--issue", type=int, required=True)
    ap.add_argument("--base", default="http://127.0.0.1:8877")
    args = ap.parse_args()
    d = SOURCES / str(args.issue)
    if not d.is_dir():
        print(f"Missing {d}", file=sys.stderr)
        return 1

    from playwright.sync_api import sync_playwright

    url = f"{args.base.rstrip('/')}/sheet.html?id={args.issue}"
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path="/usr/bin/google-chrome",
            args=["--headless=new"],
        )
        page = browser.new_page(viewport={"width": 1280, "height": 1600})
        page.goto(url, wait_until="networkidle")
        missing = page.locator(".soon")
        if "not found" in page.locator("main").inner_text().lower() and missing.count():
            print("Sheet page looks like a not-found state:", url, file=sys.stderr)
        article = page.locator("article.paper").inner_text()
        title = page.locator(".sheet-title").inner_text() if page.locator(".sheet-title").count() else ""
        mast = page.locator(".mast").inner_text() if page.locator(".mast").count() else ""
        side = page.locator(".single-side").inner_text() if page.locator(".single-side").count() else ""
        # screenshot for the verifier’s visual pass
        shot = d / "rendered-1280.png"
        page.screenshot(path=str(shot), full_page=True)
        page.set_viewport_size({"width": 375, "height": 812})
        page.screenshot(path=str(d / "rendered-375.png"), full_page=True)
        browser.close()

    (d / "rendered-text.txt").write_text(article, encoding="utf-8")
    pdf_text = ""
    for name in ("pdftotext-layout.txt", "pdftotext.txt"):
        pth = d / name
        if pth.exists():
            pdf_text = pth.read_text(encoding="utf-8", errors="replace")
            break

    art_toks = tokens(article)
    pdf_toks = tokens(pdf_text)
    art_set = set(t.lower() for t in art_toks)
    pdf_set = set(t.lower() for t in pdf_toks)
    # Tokens that look English in the PDF but are missing from the render
    missing_en = sorted(
        t for t in pdf_set - art_set
        if re.fullmatch(r"[a-z0-9'’…½-]+", t) and len(t) > 2
    )
    extra_en = sorted(
        t for t in art_set - pdf_set
        if re.fullmatch(r"[a-z0-9'’…½-]+", t) and len(t) > 2
    )

    report = d / "verify-report.md"
    lines = [
        f"# Verification helper report — issue {args.issue}",
        "",
        f"Rendered: {url}",
        f"Title: {title}",
        f"Masthead: {mast.replace(chr(10), ' / ')}",
        "",
        "This file is a **mechanical assist**. Finish pass 2 by comparing `sheet.html` to the PDF page PNGs word by word (English, Hebrew, punctuation, names, citations). Do not treat this diff as complete — pdftotext drops Hebrew letters and hyphenates at line breaks.",
        "",
        "## English tokens in pdftotext but not in the rendered article",
        "",
    ]
    if missing_en:
        lines.append(", ".join(missing_en[:200]))
        if len(missing_en) > 200:
            lines.append(f"… and {len(missing_en) - 200} more")
    else:
        lines.append("(none of length > 2)")
    lines += ["", "## English tokens in the rendered article but not in pdftotext", ""]
    if extra_en:
        lines.append(", ".join(extra_en[:200]))
        if len(extra_en) > 200:
            lines.append(f"… and {len(extra_en) - 200} more")
    else:
        lines.append("(none of length > 2)")
    lines += [
        "",
        "## Sidebar",
        "",
        "```",
        side.strip(),
        "```",
        "",
        "## Rendered article text",
        "",
        "```",
        normalize(article),
        "```",
        "",
        f"Screenshots: `{shot.name}`, `rendered-375.png`.",
        "",
    ]
    report.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print("Wrote", report)
    print(f"English tokens missing from render (sample): {missing_en[:25]}")
    print(f"English tokens extra in render (sample): {extra_en[:25]}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
