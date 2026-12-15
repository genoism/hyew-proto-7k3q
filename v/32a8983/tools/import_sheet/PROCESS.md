# Importing a Kollel halacha paper into HYEW

Two-pass process. Pass 1 transcribes a Cincinnati Community Kollel PDF into a `HYEW.sheets` entry that uses the same structure and styling as a real imported paper (`sheet.html?id=139`). Pass 2 independently checks the rendered page against the source PDF images, word by word, and does not guess.

Source PDFs and page images live in `/workspace/hyew-proto/import-sources/<issue>/`. That folder is **not deployed**.

The live “Halacha Sheets” archive (`parsha-sheets.html`) lists every real imported paper in `HYEW.sheets`, newest first — no placeholder sheets. New imports appear automatically once they are in `js/data.js`. A small link to the Kollel originals (`https://www.cincykollel.org/halacha-paper/`) stays at the bottom of the archive. Papers are also reachable from the sheet URL and from search. They are not topic-tagged and do not appear on topic pages.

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
2. Add a sheet object to `js/data.js` in the same shape as id `139`:
   - `id` / `number` — the issue number on the Kollel listing
   - **Do not set `parsha` or `topics`.** Kollel PDFs do not name a parsha, and imported papers are not topic-tagged. Sheet pages and lists show issue number + date, not a parsha or topics.
   - `year` — Hebrew year (e.g. `"5787"`)
   - `date` — ISO date from the **Kollel listing** (not a guessed Shabbos date); the site displays `Nov 2026 / 5787` via `H.fmtSheetDate` (English month + year, then Hebrew year)
   - `title` — short question in the existing “…why …?” style, taken from the paper’s question
   - `excerpt` — opening prose (used by search); `H.sheetLead` still builds list leads from the body
   - `body` — HTML using the same classes as 139: `.q` for the question block, `<p>` / `<h3>` for sections, `<i>` for italicised terms as on the paper, `<span lang="he" dir="rtl">` (or a `<p lang="he" dir="rtl">` block) for Hebrew. Question blocks (`.q`) are plain upright regular-weight text with a left oxblood rule and a plain “Q:” prefix — not bold or italic. Hebrew in the question is bold; glossary terms keep their dotted underline and italic. Use `.bl` / `.fn` only when the paper itself has a bottom-line box or a footnote list. Do not invent sections, psak, or a bottom line.
   - Optional Sefaria links use `{{sefaria:Shulchan_Arukh,_Yoreh_De'ah.289.6|(<i>Y.D.</i> 289:6)}}` in the body. Wrap **only the parenthetical reference** (the siman/se’if, daf, etc.), never the sefer name. `H.expandSefaria` in `js/site.js` turns that into a new-tab link (`target="_blank" rel="noopener noreferrer"`). Do not guess a Sefaria ref; verify the passage against the Sefaria API or page first.
   - `featured: true` if this should be the homepage paper (usually the newest real import)
   - If this import replaces a previously bookmarked id, add that old id to `H.sheetAliases` in `js/site.js` (`"old": "new"` to send it to the new issue, or `"old": "archive"` to send it to the Halacha Sheets list). Retired sample ids (147, 146–141, 91, 90, 39) are already aliased; 140 is a real imported issue.
3. Omit repeating page chrome (Kollel logo, standard contact footer) unless asked to include it. The site already carries the dedication in the footer; do not duplicate it in the body unless a given paper’s dedication differs. The sheet masthead (issue number, בס״ד, date, and the “Have You Ever Wondered…” wordmark, then the double rule) is rendered by `H.mastHtml` — do not add a “HALACHA” kicker under the wordmark, in the body or in CSS.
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
