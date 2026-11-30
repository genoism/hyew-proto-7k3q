/* Halacha sheet templates: archive (parsha-sheets.html = archive-parsha_sheet.php),
 * one parsha (parsha.html = taxonomy-parsha.php), one sheet (sheet.html = single-parsha_sheet.php). */
(function () {
  "use strict";
  var H = window.HYEW, esc = H.esc;
  var page = document.body.getAttribute("data-page");
  var params = new URLSearchParams(location.search);
  var main = document.getElementById("page-body");

  function countFor(slug) { return (H.sheets || []).filter(function (s) { return s.parsha === slug; }).length; }
  function sheetsFor(slug) { return H.sortedSheets().filter(function (s) { return s.parsha === slug; }); }

  function sheetRow(s, opts) {
    opts = opts || {};
    var lead = H.sheetLead(s);
    var meta = esc(H.sheetMeta(s));
    return '<li><a href="' + H.sheetUrl(s) + '">' +
      '<span class="t">' + esc(s.title) + "</span>" +
      (lead ? '<span class="ex">' + esc(lead) + "</span>" : "") +
      '<span class="meta sc">' + meta + "</span></a></li>";
  }

  /* ---------- archive: all sheets, newest first (from HYEW.sheets) ---------- */
  if (page === "parsha-sheets") {
    var rows = H.sortedSheets().map(function (s) {
      var lead = H.sheetLead(s, 100);
      return '<li><a href="' + H.sheetUrl(s) + '">' +
        '<span class="meta-col"><span class="num">No. ' + s.number + '</span><span class="when">' + esc(H.fmtSheetDate(s)) + "</span></span>" +
        '<span class="body-col"><span class="t">' + esc(s.title) + "</span>" +
        (lead ? '<span class="ex">' + esc(lead) + "</span>" : "") +
        "</span></a></li>";
    }).join("");
    main.innerHTML =
      '<header class="page-head"><h1>Halacha Sheets</h1>' +
      '<p class="lede">All issues, newest first.</p></header>' +
      '<ul class="sheet-archive">' + rows + "</ul>" +
      '<p class="kollel-foot">Previous issues are also collected on the <a class="u" href="https://www.cincykollel.org/halacha-paper/" target="_blank" rel="noopener">Cincinnati Community Kollel website</a>.</p>';
  }

  /* ---------- one parsha ---------- */
  if (page === "parsha") {
    var slug = params.get("p") || "";
    var p = H.parshaBySlug[slug];
    if (!p) {
      main.innerHTML = '<div class="soon"><h1>Parsha not found</h1><p>Choose a parsha from the list.</p><a class="btn sc" href="parsha-sheets.html">All halacha sheets</a></div>';
    } else {
      var book = H.books.filter(function (b) { return b.id === p.book; })[0];
      var flat = []; H.books.forEach(function (b) { flat = flat.concat(b.parshiyos); });
      var idx = flat.indexOf(p), prev = flat[idx - 1], next = flat[idx + 1];
      var list = sheetsFor(slug);
      document.title = p.en + " — Have You Ever Wondered";
      main.innerHTML =
        '<nav class="crumbs sc" aria-label="Breadcrumb"><a href="parsha-sheets.html">Halacha Sheets</a><span>/</span><a href="parsha-sheets.html#' + book.id + '">' + esc(book.en) + "</a><span>/</span><span aria-current=\"page\">" + esc(p.en) + "</span></nav>" +
        '<header class="page-head parsha-head"><div class="kicker sc red">Sefer ' + esc(book.en) + ' · <span lang="he" dir="rtl">' + esc(book.he) + "</span></div>" +
        "<h1>" + esc(p.en) + '</h1><div class="he-big" lang="he" dir="rtl">פרשת ' + esc(p.he) + "</div>" +
        '<p class="lede">' + (list.length ? list.length + " sheet" + (list.length > 1 ? "s" : "") + " on this parsha, newest first." : "No sheets on this parsha yet.") + "</p></header>" +
        (list.length ? '<ul class="sheet-list big">' + list.map(sheetRow).join("") + "</ul>"
          : '<p class="empty">The sheets for ' + esc(p.en) + ' will appear here as they are published. <a class="u" href="pages/subscribe.html">Get the weekly paper by email</a>.</p>') +
        '<nav class="pn sc" aria-label="Other parshiyos">' +
          (prev ? '<a href="' + H.parshaUrl(prev.slug) + '">← ' + esc(prev.en) + "</a>" : "<span></span>") +
          '<a href="parsha-sheets.html">All parshiyos</a>' +
          (next ? '<a href="' + H.parshaUrl(next.slug) + '">' + esc(next.en) + " →</a>" : "<span></span>") +
        "</nav>";
    }
  }

  /* ---------- single sheet ---------- */
  if (page === "sheet") {
    var requested = params.get("id") || "";
    var dest = H.sheetAliases[requested];
    if (dest) {
      if (dest === "archive") location.replace("parsha-sheets.html");
      else if (dest !== requested) location.replace("sheet.html?id=" + encodeURIComponent(dest));
      return;
    }
    if (requested && !H.sheetById(requested)) {
      document.title = "Sheet not found — Have You Ever Wondered";
      main.innerHTML = '<div class="soon"><h1>Sheet not found</h1><p>That paper isn’t on the site, or the link may be out of date.</p><a class="btn sc" href="parsha-sheets.html">All halacha sheets</a></div>';
      return;
    }
    var s = H.sheetById(requested) || H.sortedSheets()[0];
    if (!s) {
      document.title = "Halacha Sheets — Have You Ever Wondered";
      main.innerHTML = '<div class="soon"><h1>No sheets yet</h1><p>Imported papers will appear here.</p><a class="btn sc" href="parsha-sheets.html">Halacha Sheets</a></div>';
      return;
    }
    var ps = H.sheetParsha(s);
    var bk = ps ? (H.books.filter(function (b) { return b.id === ps.book; })[0] || { en: "", id: "" }) : null;
    var all = H.sortedSheets(), i = all.indexOf(s);
    var newer = all[i - 1], older = all[i + 1];
    var more, moreHeading;
    if (ps) {
      more = sheetsFor(s.parsha).filter(function (x) { return x !== s; });
      moreHeading = "More on " + ps.en;
    } else {
      more = H.sortedSheets().filter(function (x) { return x !== s; }).slice(0, 5);
      moreHeading = "More sheets";
    }
    var url = location.origin + location.pathname + "?id=" + encodeURIComponent(s.id);
    var shareText = "Have You Ever Wondered " + s.title;
    document.title = s.title.replace(/^…/, "Have You Ever Wondered ") + " — HYEW";

    var crumbs = '<nav class="crumbs sc" aria-label="Breadcrumb"><a href="parsha-sheets.html">Halacha Sheets</a>';
    if (ps) {
      crumbs += "<span>/</span><a href=\"parsha-sheets.html#" + bk.id + '">' + esc(bk.en) +
        '</a><span>/</span><a href="' + H.parshaUrl(ps.slug) + '">' + esc(ps.en) + "</a>";
    }
    crumbs += '<span>/</span><span aria-current="page">No. ' + s.number + "</span></nav>";

    var byline = (ps ? esc(ps.en) + " · " : "") + esc(H.fmtSheetDate(s));
    var dateLine = (ps ? "Shabbos, " : "") + esc(H.fmtSheetDate(s)) + "<br>No. " + s.number;
    var parshaBlock = ps
      ? '<h2 class="sc">Parsha</h2><p><a href="' + H.parshaUrl(ps.slug) + '">' + esc(ps.en) + ' <span lang="he" dir="rtl">' + esc(ps.he) + "</span></a></p>"
      : "";

    var pn = (older || newer)
      ? '<nav class="pn sheet-pn" aria-label="More sheets">' +
          (older ? '<a href="' + H.sheetUrl(older) + '"><span class="sc">← Previous sheet</span><span class="t">' + esc(older.title) + "</span></a>" : "<span></span>") +
          (newer ? '<a class="nx" href="' + H.sheetUrl(newer) + '"><span class="sc">Next sheet →</span><span class="t">' + esc(newer.title) + "</span></a>" : "<span></span>") +
        "</nav>"
      : "";
    var moreBlock = more.length
      ? '<section class="more-on"><h2 class="tg-h sc">' + esc(moreHeading) + "</h2>" +
        '<ul class="sheet-list">' + more.map(sheetRow).join("") + "</ul></section>"
      : "";

    main.innerHTML =
      crumbs +
      '<div class="single">' +
        '<article class="paper full" aria-labelledby="sheet-title">' + H.mastHtml(s, "h1") +
          '<div class="byline sc">' + byline + "</div>" +
          (s.sponsored ? '<div class="spline">' + esc(s.sponsored) + "</div>" : "") +
          '<div class="cols gl-scope">' + H.sheetBody(s) + "</div>" +
        "</article>" +
        '<aside class="single-side" aria-label="About this sheet">' +
          '<div class="meta-block">' + parshaBlock +
            '<h2 class="sc">Date</h2><p>' + dateLine + "</p>" +
            "</div>" +
          H.shareBoxHtml("Share this sheet", shareText, url) +
        "</aside>" +
      "</div>" +
      pn + moreBlock;

    H.bindShare(main, shareText, url);
  }
})();
