# WordPress plan — Have You Ever Wondered

A plugin-free custom theme. All of this uses core WordPress APIs only: custom post types, a shared taxonomy, term meta, `pre_get_posts`, a theme admin page, and an optional WP-CLI command. No SearchWP, Relevanssi, WP All Import, ACF, or other plugins.

Recommended hosting: WordPress.com (Personal plan or higher). Per WordPress.com's own theme-upload guide (reviewed Oct 2026), custom theme upload, SFTP, SSH and WP-CLI are available starting at the Personal plan, and the official WordPress.com connector allows direct management. Self-hosted WordPress (DreamHost, IONOS, etc.) also works, using core's REST API with an Application Password.

## Content model

Two custom post types, registered in `functions.php`:

- `qa` — one post per question. Post title = the question. Post content = the answer. Public, has an archive, `show_in_rest` true, `exclude_from_search` false. Rewrite slug `qa`, so permalinks are `/qa/can-you-set-a-timer-on-shabbos/` (generated from the question’s words).
- `parsha_sheet` — one post per weekly HYEW paper. Title = the paper’s question-title. Content = the body of the paper. Post meta (registered with `register_post_meta`): `issue_number`, `hebrew_year`, `week_of`. `parsha` is optional and is **not** set on papers imported from the Kollel PDFs (those PDFs do not name a parsha). Papers are not tagged with `topic`. Public, has an archive, searchable. Permalinks such as `/papers/why-we-wait-six-hours/`.

One taxonomy, `topic`, attached to the `qa` post type only (`hierarchical => true`); papers are not topic-tagged:

- Parent terms are the site topics (`shabbos`, `kashrus`). Child terms are subtopics (`shabbos-melacha`, `kashrus-basar-chalav`). The homepage lists only top-level terms (`parent => 0`). A Q&A may have one or more subtopics (and therefore their parent topics). Halacha sheets are not assigned topic terms.
- Hebrew name stored as term meta, key `hebrew_name`, via `register_term_meta`, on both parent and child terms. Add a “Hebrew name” field on the term edit screen with the core hooks `topic_add_form_fields`, `topic_edit_form_fields`, `created_topic`, and `edited_topic`. No ACF.
- Term slug is the English name. Parent archive at `/topics/shabbos/`. Child archive at `/topics/shabbos-melacha/` (unique slugs; no need for a nested rewrite). If a later review prefers nested URLs, `rewrite.hierarchical` can be turned on without a plugin.

The homepage featured paper is the latest `parsha_sheet`, or a theme-mod override so a specific issue can be pinned.

## Search (core only)

Native WordPress search already looks through title and content. Set `exclude_from_search => false` on both post types so they are included.

In `pre_get_posts`, when `is_search()` and the main query:

- Limit `post_type` to `qa` and `parsha_sheet` (do not return ordinary posts or pages in this search).
- Optionally also match topic and subtopic names by finding terms in `topic` (parents and children) whose name or Hebrew meta contains the query, then adding a `tax_query` with an `OR` relation against the keyword search. This can be done with a `posts_clauses` or a two-step query; keep it simple and documented in the theme.

Do not try to replace the main search with a plugin index. Native search is literal word matching, not fuzzy. That is acceptable for this site if questions and paper bodies are stored as post content (so the words are actually in the database).

Grouped results live in `search.php`. Ignore or replace the main loop and run two `WP_Query` calls with the same `s` parameter, one for `qa` and one for `parsha_sheet`. Render two labeled sections: “Questions & Answers” and “Parsha Sheets.” Highlighting can be a small bit of theme PHP/CSS, not a plugin.

## CSV import (inside the theme, one-time)

The Q&A spreadsheet columns are `question,answer,topic1,topic2,topic3,subtopic1,subtopic2,subtopic3`. Topic and subtopic columns may be empty. A subtopic implies its parent topic: if a row names a subtopic, the importer assigns both the child term and that child’s parent, even when the parent was not repeated in a topic column. If a row names only a parent topic, assign that parent (useful before subtopics are filled in). The file `sample-qa.csv` in this prototype is a stand-in and will be replaced with the real sheet.

Add a Tools admin page (`add_management_page`) in the theme: upload a CSV, verify a nonce, parse with `fgetcsv`, and for each row:

1. Find or create each named parent topic term (`term_exists` / `wp_insert_term`). Then find or create each named subtopic as a child of its parent (`parent` argument on `wp_insert_term`). Hebrew names can be filled in later on the term edit screen, or from further columns if the real sheet includes them.
2. Insert a `qa` post (`wp_insert_post`) with the question as title and the answer as content.
3. Assign all present topic and subtopic terms with `wp_set_object_terms` (parents plus children).
4. Skip or update a row if a `qa` with the same title already exists, and report a count of created / skipped / failed rows.

Also register a WP-CLI command when `WP_CLI` is defined, for example:

    wp hyew import-qa /path/to/questions.csv

Same logic as the admin page, no browser required. This is a one-time (or occasional) importer, not a standing plugin.

## Parsha sheets from Word documents

Each weekly paper will later arrive as a Word document and become one `parsha_sheet` post. Still no plugins (no Mammoth or similar).

Practical plugin-free path:

1. Convert each `.docx` outside WordPress — paste into the block editor (usually good enough), or convert with a local tool such as pandoc to HTML, then import.
2. Optional: a second theme WP-CLI command, `wp hyew import-sheet`, that takes an HTML or Markdown file plus flags for `--title`, `--number`, and `--date` (no `--parsha` or topic flags for Kollel imports), and creates the post with meta.

Store the full paper body as post content so homepage excerpts, the single-paper template, and native search all read from the same place.

## Theme templates (map from this prototype)

- `front-page.php` — topic grid (top-level `topic` terms only, English name + `hebrew_name` meta) and the featured `parsha_sheet`. The reviewed layout is: search below the header; the featured paper in a right rail (not below the topics); topics listing Q&As directly (Topic → Q&As). Subtopic data is already modeled (hierarchical `topic` terms) so a Topic → Subtopics → Q&As drilldown can be re-enabled later without changing the data model; it is not shown in the current prototype.
- `taxonomy-topic.php` — `pre_get_posts` limits the main query to the `qa` post type. Topic archives list Q&As only. If the term is a **parent topic** and the site is using the flat drilldown, list that topic’s Q&As (questions assigned to the parent or to any of its children). If the term is a parent and the site is using subtopics, list the child terms (English with Hebrew beneath) linking to each child archive — not the Q&As themselves. If the term is a **child (subtopic)**, list only Q&As assigned to that child, with breadcrumb Home › Parent › Subtopic. English name with the Hebrew term meta beneath in every case. No per-topic counts.
- `single-qa.php` — breadcrumb (Home › first topic, or Home › Topic › Subtopic when subtopics are in use), question as the title, answer, clickable chips (parent topic terms, or subtopic terms when that drilldown is on; term links), the same share-box partial used on `single-parsha_sheet.php` (native Share…, Copy link, WhatsApp, Email, Print), a “More questions on [topic]” or “More questions on [subtopic]” list for each of the post’s terms at the current level (up to about five each, excluding the current post and deduped), and an “Ask a follow-up question” link to the Ask page that prefills the form with a reference to this question. Print stylesheet prints just the Q&A.
- `single-parsha_sheet.php` — see “Parsha sheets: taxonomy, archive, single, sharing” below.
- `search.php` — grouped results, as above.
- `archive-qa.php` / `archive-parsha_sheet.php` if useful.
- Static pages for About, Haskamos, Ask a Question, Donate, Subscribe — ordinary WordPress Pages with page templates as needed. The ask form can start as a simple `mailto:` or a theme `admin-post.php` handler; a full ticketing flow is later work.
- `header.php` / `footer.php` — full “Have You Ever Wondered” wordmark, search form (`get_search_form`), nav, mobile menu.


## Halacha sheets (internally still a `parsha_sheet` CPT): taxonomy, archive, single, sharing (prototype v3)

The public name is **Halacha Sheets**. The prototype archive lists every paper newest first (issue number, date, title, and a short excerpt) and keeps a small link to the Cincinnati Community Kollel archive at `https://www.cincykollel.org/halacha-paper/` at the bottom of the page. New papers are imported from that archive with the two-pass pipeline in `tools/import_sheet/` (transcribe from the PDF page images, then verify the rendered sheet against those images). Imported papers are not assigned a parsha or topic tags. The `parsha` taxonomy is optional and unused for imported Kollel papers; the `topic` taxonomy is used for Q&As only.

- **`parsha` taxonomy** on `parsha_sheet` is **optional / unused for imported papers**. Kollel PDFs do not name a parsha, so imported posts are not assigned a parsha term. If the taxonomy is kept for possible later use, it may stay hierarchical (chumashim as parents, 54 parshiyos as children) but a sheet must not be required to have a parsha term. `hebrew_year` and the Kollel listing date stay post meta.
- **Archive page** (publicly titled Halacha Sheets): `archive-parsha_sheet.php` (`/halacha-sheets/` or similar) lists all `parsha_sheet` posts newest first, matching the prototype’s editorial list (issue number and date in a left column, title, ~100-character excerpt, hairline rules). A small text link to `https://www.cincykollel.org/halacha-paper/` sits at the bottom. Do not list parsha names for imported papers that have none.
- **`taxonomy-parsha.php`** (`/parsha/lech-lecha/`): all sheets on that parsha, newest first, with previous/next parsha links.
- **`single-parsha_sheet.php`** (`/papers/<slug>/`): masthead (issue number, בס״ד, date, “Have You Ever Wondered…” wordmark, then the double rule — no “HALACHA” kicker under the wordmark), title, full body, issue number + date (`Nov 2026 / 5787` from the Kollel listing date). No topic chips and no link to a source PDF. Show a parsha line only when a parsha term is actually assigned (imported papers will not have one). `previous_post_link` / `next_post_link`, and a “More sheets” list of other papers (or “More on [parsha]” only when a parsha is assigned). The homepage featured sheet, past weeks, and search results link to this permalink (no modal).
- **Share links, no plugin:** a shared theme partial (`share-box.php`) used on both `single-parsha_sheet.php` and `single-qa.php`. Plain links built with `rawurlencode( get_permalink() )`: WhatsApp (`https://wa.me/?text=`), email (`mailto:?subject=&body=`), print (`window.print()`), plus a ~30-line theme JS for Copy link (Clipboard API with a fallback) and the Web Share API (`navigator.share`) when the browser supports it. No third-party scripts or tracking.
- **Print stylesheet** in the theme so a sheet prints as the single paper, and a Q&A page prints as just the question and answer.

## Glossary of transliterated terms (no plugin)

- Storage: a `glossary_term` custom post type (title = canonical term; meta `variants` (one per line), `hebrew`, and the content or excerpt = the short definition), or, for a smaller setup, one JSON theme option. The prototype’s `glossary.csv` (term, variants, hebrew, definition) can be imported with the same theme CSV tool used for Q&As.
- Output: the theme prints the terms as one small cached JS object (`wp_add_inline_script` or a transient-cached `glossary.js`), and `glossary-ui.js` does the matching in the browser, on content areas only (`.gl-scope`: sheet body, Q&A question and answer, homepage excerpt). Nothing is written into post content, so the glossary can change without touching posts.
- Matching rules (same as `js/glossary-ui.js`): exact variant match first (case-insensitive; straight/curly apostrophes and hyphens ignored), longest phrase first. Then a normalized key: kh→ch, doubled letters collapsed, ai/ay→ei, a final h after a vowel dropped, and a final t→s (-os/-ot, -is/-it). Then a vowel-dropped key for words longer than 4 letters (inner a/e removed). Fuzzy matches need every word to be at least 4 letters after normalization and not on the English stoplist; a `never` list blocks a word entirely. Only the first occurrence per paragraph is marked (configurable: paragraph, whole section, or every occurrence).

## What this theme will not do

It will not install or depend on plugins. If native search later proves too weak, that is a separate conversation; the first build stays on core `WP_Query`.
