# Kollel sheet import

Repeatable two-pass pipeline for transcribing a [Cincinnati Community Kollel](https://www.cincykollel.org/halacha-paper/) “Have You Ever Wondered” PDF into this prototype, in the same structure and styling as `sheet.html?id=139`.

Full instructions: [PROCESS.md](PROCESS.md).

```bash
python3 tools/import_sheet/fetch_kollel.py --list
python3 tools/import_sheet/fetch_kollel.py --next
python3 tools/import_sheet/extract.py --issue <N>
# transcribe from import-sources/<N>/page-*.png into js/data.js
python3 tools/import_sheet/verify.py --issue <N>
```

Source PDFs and page images stay in `import-sources/` and are not deployed.
