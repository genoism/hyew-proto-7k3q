# Importing a Kollel halacha paper into HYEW

Two-pass process. Pass 1 transcribes a Cincinnati Community Kollel PDF into a `HYEW.sheets` entry that uses the same structure and styling as the featured sample (`sheet.html?id=147`). Pass 2 independently checks the rendered page against the source PDF images, word by word, and does not guess.

Source PDFs and page images live in `/workspace/hyew-proto/import-sources/<issue>/`. That folder is **not deployed**.

The live “Halacha Sheets” archive page stays a link to the Kollel originals (`https://www.cincykollel.org/halacha-paper/`). Imported papers are added to `js/data.js` and are reachable from the sheet URL, search, topic chips, and the “Halacha sheets on this topic” list on a topic page.

## Prerequisites

- `pdftotext` and `pdftoppm` (poppler-utils)
- Python 3
- Playwright with Chrome at `/usr/bin/google-chrome` for pass 2
- Optional: `tesseract` with `eng` and `heb` — assist only; the PDF page images are authoritative, especially for Hebrew (pdftotext often drops letters such as the vav in הגאון)

## Pass 1 — transcribe

From `/workspace/hyew-proto`:

```bash
# List issues on the Kollel page and see which ids are already in js/data.js
python3 tools/import_sheet/fetch_kollel.py --list

# Download the newest issue that is not already on the site (or pass --issue N)
python3 tools/import_sheet/fetch_kollel.py --next
# or: python3 tools/import_sheet/fetch_kollel.py --issue 139

# Extract text + page PNGs into import-sources/<issue>/
python3 tools/import_sheet/extract.py --issue 139
```

Then, working from the **page PNGs** (and using `pdftotext-layout.txt` only as a guide for English):

1. Read every page image. Do not trust pdftotext for Hebrew, nikkud, gershayim, or names.
2. Add a sheet object to `js/data.js` in the same shape as id `147`:
   - `id` / `number` — the issue number on the Kollel listing
   - `parsha` — slug of the Shabbos parsha that week (confirm on the PDF if printed; otherwise from the Kollel date). Do not invent a parsha.
   - `year` — Hebrew year (e.g. `"5787"`)
   - `date` — ISO date; the site displays `Nov 2026 / 5787` via `H.fmtSheetDate` (English month + year, then Hebrew year)
   - `title` — short question in the existing “…why …?” style, taken from the paper’s question
   - `topics` — 1–3 existing topic ids from `HYEW.topics` (do not create new topics)
   - `excerpt` — opening prose (used by search); `H.sheetLead` still builds list leads from the body
   - `body` — HTML using the same classes as 147: `.q` for the question, `<p>` / `<h3>` for sections, `<i>` for italicised terms as on the paper, `<span lang="he" dir="rtl">` (or a `<p lang="he" dir="rtl">` block) for Hebrew. Use `.bl` / `.fn` only when the paper itself has a bottom-line box or a footnote list. Do not invent sections, psak, or a bottom line.
   - optional `source` — direct URL of the Kollel PDF (shown as “Original PDF” on the sheet sidebar)
3. Omit repeating page chrome (Kollel logo, standard contact footer) unless asked to include it. The site already carries the dedication in the footer; do not duplicate it in the body unless a given paper’s dedication differs.
4. Join hyphenated line-breaks (`oppor-tunity` → `opportunity`). Keep the paper’s wording, punctuation, and names.
5. Bump the cache-bust query (`v=`) on the HTML pages after the entry is in `data.js`.

Record citations, uncertain letters, and any judgment calls in `import-sources/<issue>/NOTES.md`.

## Pass 2 — verify

```bash
# Requires the proto server (python3 -m http.server 8877 in hyew-proto)
python3 tools/import_sheet/verify.py --issue 139 --base http://127.0.0.1:8877
```

This writes `import-sources/<issue>/verify-report.md` with the rendered sheet text and a token comparison against pdftotext. **That mechanical diff is not sufficient.** Do a second, independent visual pass:

- Compare the rendered `sheet.html?id=<n>` (desktop and a narrow width) to each PDF page image.
- Check English and Hebrew word by word, including footnotes or inline sources, numbering, punctuation, names, and (if present on the sheet page) the dedication.
- Fix `js/data.js`, re-run the verifier, and repeat until the visual pass is clean.
- Flag anything you cannot confirm. Do not guess at nikkud, a name, or a citation.

## After a clean verify

- Screenshot the sheet at desktop and 375px into `shots/` (not deployed).
- Deploy with the usual `copytree` (ignore `shots`, `.git`, `*.zip`, `incoming`, **and `import-sources`**), keep `.nojekyll` and `/v/`, commit as `genoism`, push, confirm live 200 with the new cache-bust.

## Next sheet

```bash
python3 tools/import_sheet/fetch_kollel.py --next
python3 tools/import_sheet/extract.py --issue <N>
# transcribe into js/data.js from the page PNGs
python3 tools/import_sheet/verify.py --issue <N>
# fix, re-verify, screenshot, deploy
```
