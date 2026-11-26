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
    if (!opts.hideTopics) meta += " · " + esc(H.topicLabelList(s.topics));
    return '<li><a href="' + H.sheetUrl(s) + '">' +
      '<span class="t">' + esc(s.title) + "</span>" +
      (lead ? '<span class="ex">' + esc(lead) + "</span>" : "") +
      '<span class="meta sc">' + meta + "</span></a></li>";
  }

  /* ---------- archive: previous issues live on the Kollel site ---------- */
  if (page === "parsha-sheets") {
    var html = '<header class="page-head"><h1>Halacha Sheets</h1>' +
      '<p class="lede">Previous issues of Have You Ever Wondered are collected on the Cincinnati Community Kollel website.</p></header>' +
      '<div class="kollel-archive">' +
        '<p><a class="btn sc" href="https://www.cincykollel.org/halacha-paper/" target="_blank" rel="noopener">View the halacha sheets on the Kollel website</a></p>' +
        '<p class="note"><a class="u" href="https://www.cincykollel.org/halacha-paper/" target="_blank" rel="noopener">cincykollel.org/halacha-paper</a></p>' +
      "</div>";
    main.innerHTML = html;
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
    if (H.sheetAliases[requested] && H.sheetAliases[requested] !== requested) {
      location.replace("sheet.html?id=" + encodeURIComponent(H.sheetAliases[requested]));
      return;
    }
    var s = H.sheetById(requested) || H.sortedSheets()[0];
    var ps = H.sheetParsha(s);
    var bk = ps ? (H.books.filter(function (b) { return b.id === ps.book; })[0] || { en: "", id: "" }) : null;
    var all = H.sortedSheets(), i = all.indexOf(s);
    var newer = all[i - 1], older = all[i + 1];
    var more, moreHeading, moreEmpty;
    if (ps) {
      more = sheetsFor(s.parsha).filter(function (x) { return x !== s; });
      moreHeading = "More on " + ps.en;
      moreEmpty = "This is the only sheet on " + ps.en + ' so far. <a class="u" href="parsha-sheets.html">Browse all halacha sheets</a>.';
    } else {
      var tops = s.topics || [];
      more = H.sortedSheets().filter(function (x) {
        if (x === s) return false;
        return (x.topics || []).some(function (tid) { return tops.indexOf(tid) !== -1; });
      }).slice(0, 5);
      moreHeading = tops.length ? "More on " + H.topicName(tops[0]) : "More sheets";
      moreEmpty = 'More papers will appear here as they are imported. <a class="u" href="parsha-sheets.html">Halacha Sheets</a>.';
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

    main.innerHTML =
      crumbs +
      '<div class="single">' +
        '<article class="paper full" aria-labelledby="sheet-title">' + H.mastHtml(s, "h1") +
          '<div class="byline sc">' + byline + "</div>" +
          (s.sponsored ? '<div class="spline">' + esc(s.sponsored) + ' · <a class="u" href="pages/sponsor.html">Sponsor the next one</a></div>' : "") +
          '<div class="cols gl-scope">' + H.sheetBody(s) + "</div>" +
          (s.body ? "" : '<p class="disclaimer">Sample sheet (placeholder). The full paper will appear here once the Word document is converted.</p>') +
        "</article>" +
        '<aside class="single-side" aria-label="About this sheet">' +
          '<div class="meta-block">' + parshaBlock +
            '<h2 class="sc">Date</h2><p>' + dateLine + "</p>" +
            '<h2 class="sc">Topics</h2><div class="topic-chips">' + H.chips(s.topics, false) + "</div>" +
            (s.source ? '<h2 class="sc">Original</h2><p><a class="u" href="' + esc(s.source) + '" target="_blank" rel="noopener">PDF on the Kollel website</a></p>' : "") +
            "</div>" +
          H.shareBoxHtml("Share this sheet", shareText, url) +
        "</aside>" +
      "</div>" +
      '<nav class="pn sheet-pn" aria-label="More sheets">' +
        (older ? '<a href="' + H.sheetUrl(older) + '"><span class="sc">← Previous sheet</span><span class="t">' + esc(older.title) + "</span></a>" : "<span></span>") +
        (newer ? '<a class="nx" href="' + H.sheetUrl(newer) + '"><span class="sc">Next sheet →</span><span class="t">' + esc(newer.title) + "</span></a>" : "<span></span>") +
      "</nav>" +
      '<section class="more-on"><h2 class="tg-h sc">' + esc(moreHeading) + "</h2>" +
        (more.length ? '<ul class="sheet-list">' + more.map(sheetRow).join("") + "</ul>"
          : '<p class="empty">' + moreEmpty + "</p>") +
      "</section>";

    H.bindShare(main, shareText, url);
  }
})();
