/* Have You Ever Wondered — shared site chrome (header, search, mobile menu,
 * footer) and helpers. Every page includes this, so the header is the same
 * markup + CSS everywhere (the WordPress equivalent is header.php/footer.php).
 * Pages set <body data-base=""> (root) or data-base="../" (pages/). */
(function () {
  "use strict";
  var H = window.HYEW = window.HYEW || {};
  var body = document.body;
  var base = body.getAttribute("data-base") || "";
  H.base = base;

  /* ---------- helpers ---------- */
  var topicById = {};
  (H.topics || []).forEach(function (t) { topicById[t.id] = t; });
  H.topicById = topicById;
  H.topicName = function (id) { return topicById[id] ? topicById[id].en : id; };
  H.topicLabelList = function (ids) { return (ids || []).map(H.topicName).join(" · "); };
  var subtopicById = {};
  (H.subtopics || []).forEach(function (s) { subtopicById[s.id] = s; });
  H.subtopicById = subtopicById;
  H.subtopicName = function (id) { return subtopicById[id] ? subtopicById[id].en : id; };
  H.subtopicLabelList = function (ids) { return (ids || []).map(H.subtopicName).join(" · "); };
  H.subtopicsForTopic = function (tid) {
    return (H.subtopics || []).filter(function (s) { return s.parent === tid; });
  };
  H.qaForSubtopic = function (sid) {
    return (H.qa || []).filter(function (it) { return (it.subtopics || []).indexOf(sid) !== -1; });
  };
  H.esc = function (str) {
    return String(str == null ? "" : str).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  };
  /* Whole-word matching: the query must start and end on a word edge
     (works for Hebrew too). "rav" matches "rav" and "Rav", not "gravy". */
  function reEsc(w) { return w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
  H.wordRe = function (q, flags) {
    var phrase = (q || "").trim().split(/\s+/).map(reEsc).join("\\s+");
    if (!phrase) return null;
    try { return new RegExp("(^|[^\\p{L}\\p{N}])(" + phrase + ")(?![\\p{L}\\p{N}])", "iu" + (flags || "")); }
    catch (e) { return null; }
  };
  H.plain = function (html) {
    html = (html || "").replace(/<sup[^>]*>[\s\S]*?<\/sup>/gi, "")
      .replace(/<\/(p|h\d|li|div|ul|ol|blockquote)>|<br\s*\/?>/gi, " ");
    var d = document.createElement("div"); d.innerHTML = html;
    return (d.textContent || "").replace(/\s+/g, " ").trim();
  };
  H.highlight = function (text, q) {
    var safe = H.esc(text);
    if (!q || !q.trim()) return safe;
    var re = H.wordRe(H.esc(q.trim()), "g");
    return re ? safe.replace(re, "$1<mark>$2</mark>") : safe;
  };
  /* A short excerpt around the first match, for results pages */
  H.snippet = function (text, q, len) {
    len = len || 170;
    var re = H.wordRe(q); if (!re) return "";
    var m = re.exec(text); if (!m) return "";
    var at = m.index + m[1].length;
    var start = Math.max(0, at - Math.floor(len / 2));
    if (start > 0) { var sp = text.indexOf(" ", start); if (sp !== -1 && sp < at) start = sp + 1; }
    var end = Math.min(text.length, start + len);
    if (end < text.length) { var sp2 = text.lastIndexOf(" ", end); if (sp2 > at) end = sp2; }
    return (start > 0 ? "… " : "") + H.highlight(text.slice(start, end), q) + (end < text.length ? " …" : "");
  };
  H.parsha = function (slug) { return (H.parshaBySlug || {})[slug] || { slug: slug, en: slug, he: "" }; };
  /* Imported Kollel papers have no parsha (the PDFs do not name one). */
  H.sheetParsha = function (s) {
    if (!s || !s.parsha) return null;
    return (H.parshaBySlug || {})[s.parsha] || null;
  };
  /* Retired sample ids: "archive" → the Halacha Sheets list; a real issue id → that paper
     (147 was the featured placeholder replaced by imported issue 139). */
  H.sheetAliases = {
    "147": "139",
    "146": "archive", "145": "archive", "144": "archive",
    "39": "archive"
  };
  H.sheetById = function (id) {
    id = String(id || "");
    var dest = H.sheetAliases[id];
    if (dest && dest !== "archive") id = dest;
    return (H.sheets || []).filter(function (s) { return s.id === String(id); })[0];
  };
  H.sheetUrl = function (s) { return base + "sheet.html?id=" + encodeURIComponent(s.id); };
  H.parshaUrl = function (slug) { return base + "parsha.html?p=" + encodeURIComponent(slug); };
  H.topicUrl = function (id) { return base + "topic.html?id=" + encodeURIComponent(id); };
  H.qaById = function (id) {
    id = String(id || "");
    if (!id) return null;
    return (H.qa || []).filter(function (it) { return it.slug === id || it.id === id; })[0] || null;
  };
  H.qaForTopic = function (tid) {
    return (H.qa || []).filter(function (it) { return (it.topics || []).indexOf(tid) !== -1; });
  };
  H.qaUrl = function (it) {
    var slug = typeof it === "string" ? it : (it && it.slug);
    return base + "qa.html?id=" + encodeURIComponent(slug || "");
  };
  H.askFollowupUrl = function (it) {
    var slug = typeof it === "string" ? it : (it && it.slug);
    return base + "pages/ask.html?followup=" + encodeURIComponent(slug || "");
  };
  var MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  /* English month + year only, e.g. "Nov 2026". */
  H.fmtDate = function (iso) {
    if (!iso) return "";
    var p = iso.split("-");
    var mon = MONTHS[parseInt(p[1], 10) - 1] || "";
    return (mon ? mon + " " : "") + p[0];
  };
  /* Combined display: "Nov 2026 / 5787". */
  H.fmtSheetDate = function (s) {
    if (!s) return "";
    var en = H.fmtDate(s.date);
    if (en && s.year) return en + " / " + s.year;
    return en || String(s.year || "");
  };
  /* Sheets newest first */
  H.sortedSheets = function () {
    /* Numbered sheets first, by issue number descending; sheets without a
     * number (non-numeric id, e.g. the Sefira paper) follow, by date descending. */
    function numbered(x) { return /^\d+$/.test(String(x.id)); }
    return (H.sheets || []).slice().sort(function (a, b) {
      var na = numbered(a), nb = numbered(b);
      if (na && nb) return Number(b.number) - Number(a.number);
      if (na !== nb) return na ? -1 : 1;
      return String(b.date || "").localeCompare(String(a.date || ""));
    });
  };
  /* Label shown in place of the issue number: "No. 142", or "Sefira" for the unnumbered Sefira paper. */
  H.sheetNo = function (s) {
    if (/^\d+$/.test(String(s.id))) return "No. " + s.number;
    return s.number ? String(s.number) : String(s.id);
  };
  H.sheetText = function (s) { return s._text || (s._text = H.plain(H.sheetBody(s))); };
  /* First ~100 characters of a sheet's body, cut at a word boundary, for lists. */
  H.sheetLead = function (s, len) {
    len = len || 100;
    var text = H.sheetText(s) || "";
    text = text.replace(/^\s*sample excerpt \(placeholder\):\s*/i, "");
    if (text.length <= len) return text;
    var chunk = text.slice(0, len);
    var sp = chunk.lastIndexOf(" ");
    if (sp > 0) chunk = chunk.slice(0, sp);
    return chunk.replace(/[.,;:!?…]+$/, "").trim() + "…";
  };
  H.searchItems = function (q) {
    var re = H.wordRe(q);
    if (!re) return { qa: [], sheets: [] };
    function hit(parts) { return re.test(parts.join(" \n ")); }
    return {
      qa: (H.qa || []).filter(function (it) {
        var parts = [H.qaPlain(it.question), H.qaPlain(it.answer)].concat((it.topics || []).map(H.topicName));
        (it.subtopics || []).forEach(function (sid) {
          var s = subtopicById[sid];
          if (s) parts.push(s.en, s.he);
        });
        return hit(parts);
      }),
      sheets: H.sortedSheets().filter(function (it) {
        var p = H.sheetParsha(it);
        var parts = [it.title, it.excerpt || "", H.sheetText(it), it.year, H.sheetNo(it)];
        if (p) parts.push(p.en, p.he);
        return hit(parts);
      })
    };
  };
  H.sheetMeta = function (s) {
    var parts = [H.sheetNo(s)];
    var p = H.sheetParsha(s);
    if (p) parts.push(p.en);
    var d = H.fmtSheetDate(s);
    if (d) parts.push(d);
    return parts.join(" · ");
  };

  /* ---------- layout option (search position), shared across pages ---------- */
  var params = new URLSearchParams(location.search);
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  /* Locked: search stays below the header. Header placement can be re-enabled later. */
  var searchOpt = "below";
  store.set("hyew-search", "below");
  H.setSearchOpt = function (v) {
    searchOpt = v === "header" ? "header" : "below";
    store.set("hyew-search", searchOpt);
    body.setAttribute("data-search", searchOpt);
  };
  H.getSearchOpt = function () { return searchOpt; };
  H.store = store;
  body.setAttribute("data-search", searchOpt);

  /* Topics drilldown: "topic" = Topic → Q&As (default); "sub" = Topic → Subtopics → Q&As */
  /* Locked: Topic → Q&As is the only shown mode. Subtopic data and helpers remain for later. */
  var drillOpt = "topic";
  store.set("hyew-drill", "topic");
  H.setDrillOpt = function (v) {
    drillOpt = v === "sub" ? "sub" : "topic";
    store.set("hyew-drill", drillOpt);
    body.setAttribute("data-drill", drillOpt);
  };
  H.getDrillOpt = function () { return drillOpt; };
  H.isSubDrill = function () { return drillOpt === "sub"; };
  body.setAttribute("data-drill", drillOpt);
  H.withDrill = function (url) {
    if (drillOpt !== "sub") return url;
    return url + (url.indexOf("?") >= 0 ? "&" : "?") + "drill=sub";
  };
  H.topicUrl = function (id) { return H.withDrill(base + "topic.html?id=" + encodeURIComponent(id)); };
  H.subtopicUrl = function (sid) {
    var s = subtopicById[sid];
    if (!s) return H.topicUrl(sid);
    return H.withDrill(base + "topic.html?id=" + encodeURIComponent(s.parent) + "&sub=" + encodeURIComponent(s.id));
  };

  /* ---------- chrome markup ---------- */
  var cur = body.getAttribute("data-page") || "";
  function nav(href, label, key, cls) {
    return '<a href="' + base + href + '"' + (cls ? ' class="' + cls + '"' : "") +
      (cur === key ? ' aria-current="page"' : "") + ">" + label + "</a>";
  }
  var brand = '<a class="brand" href="' + base + 'index.html"><b>HYEW</b><i>Have You Ever Wondered</i></a>';
  var headerHtml =
    '<a class="skip" href="#main">Skip to content</a>' +
    '<header class="site">' +
      '<button class="menu-btn sc" type="button" aria-controls="mobile-menu" aria-expanded="false" data-open-menu>' +
        '<svg class="menu-ic" viewBox="0 0 18 14" width="18" height="14" aria-hidden="true" focusable="false" shape-rendering="crispEdges">' +
          '<rect class="b1" x="0" y="0" width="18" height="2" fill="currentColor"/>' +
          '<rect class="b2" x="0" y="6" width="18" height="2" fill="currentColor"/>' +
          '<rect class="b3" x="0" y="12" width="18" height="2" fill="currentColor"/>' +
        "</svg>" +
        '<span class="menu-lbl">Menu</span></button>' +
      brand +
      '<nav class="nav-l sc" aria-label="Primary">' +
        nav("index.html", "Home", "home") + nav("parsha-sheets.html", "Halacha Sheets", "parsha-sheets") +
        nav("haskamos.html", "Haskamos", "haskamos") + nav("pages/about.html", "About", "about") +
      "</nav>" +
      '<div class="search search-in-header" data-search-root="header">' +
        '<form class="search-field" role="search" action="' + base + 'index.html">' +
          '<label class="vh" for="q-header">Search questions and halacha sheets</label>' +
          '<input id="q-header" type="search" name="q" placeholder="Search questions and halacha sheets…" autocomplete="off" aria-controls="drop-header">' +
          '<button type="submit" class="sc"><svg class="s-ic" viewBox="0 0 20 20" width="15" height="15" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M13 13l5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span>Search</span></button>' +
        "</form>" +
        '<div class="search-drop" id="drop-header" hidden aria-label="Search suggestions"></div>' +
      "</div>" +
      '<nav class="nav-r sc" aria-label="Secondary">' +
        nav("pages/ask.html", "Ask a Question", "ask") +
        nav("pages/donate.html", "Donate", "donate", "don") +
      "</nav>" +
    "</header>" +
    '<div class="search-band"><div class="wrap"><div class="search" data-search-root="below">' +
      '<form class="search-field" role="search" action="' + base + 'index.html">' +
        '<label class="vh" for="q-below">Search questions and halacha sheets</label>' +
        '<input id="q-below" type="search" name="q" placeholder="Ask a word, a topic, a question…" autocomplete="off" aria-controls="drop-below">' +
        '<button type="submit" class="sc"><svg class="s-ic" viewBox="0 0 20 20" width="15" height="15" aria-hidden="true" focusable="false"><circle cx="8.5" cy="8.5" r="6" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M13 13l5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg><span>Search</span></button>' +
      "</form>" +
      '<div class="search-drop" id="drop-below" hidden aria-label="Search suggestions"></div>' +
    "</div></div></div>";

  var menuHtml =
    '<div class="mobile-menu" id="mobile-menu" hidden>' +
      '<div class="mm-top">' + brand + '<button type="button" class="mm-close" data-close-menu>Close</button></div>' +
      '<nav aria-label="Mobile">' +
        nav("index.html", "Home", "home") + nav("parsha-sheets.html", "Halacha Sheets", "parsha-sheets") +
        nav("haskamos.html", "Haskamos", "haskamos") + nav("pages/about.html", "About", "about") +
        nav("pages/ask.html", "Ask a Question", "ask") + nav("pages/subscribe.html", "Subscribe", "subscribe") +
        nav("pages/donate.html", "Donate", "donate") +
      "</nav>" +
    "</div>";

  var footerHtml =
    '<footer class="site sc">' +
      '<div><span class="foot-brand">Have You Ever Wondered</span><span class="foot-sub">A weekly halacha paper.</span></div>' +
      "<div>" + nav("index.html", "Home") + nav("pages/about.html", "About") + nav("haskamos.html", "Haskamos") + nav("parsha-sheets.html", "Halacha Sheets") + "</div>" +
      "<div>" + nav("pages/ask.html", "Ask a Question") + nav("pages/subscribe.html", "Subscribe") + nav("pages/donate.html", "Donate") + "</div>" +
      '<div class="foot-ded"><p><span class="l">In the Zechus of a Refuah Shleima of my Rabbeim,</span><span class="l">Rav Shmuel Kamenetzky <i>shlita</i>,</span><span class="l" lang="he" dir="rtl">הגאון הרב שמואל בן איטא עטיל</span><span class="l">and Rav Moshe Heinemann <i>shlita</i>,</span><span class="l" lang="he" dir="rtl">הגאון הרב משה בן פיגלא</span></p><p class="copy">© 2026 · HYEWhalacha.com</p></div>' +
    "</footer>";

  var hSlot = document.getElementById("site-header");
  if (hSlot) hSlot.outerHTML = headerHtml;
  var fSlot = document.getElementById("site-footer");
  if (fSlot) fSlot.outerHTML = footerHtml + menuHtml;
  else document.body.insertAdjacentHTML("beforeend", menuHtml);

  /* ---------- search ---------- */
  H.onSearchSubmit = null; /* homepage overrides to show results in-page */

  function hideDrops() {
    document.querySelectorAll(".search-drop").forEach(function (d) { d.hidden = true; d.innerHTML = ""; });
  }
  H.hideDrops = hideDrops;
  H.visibleSearchInput = function () {
    return document.getElementById(searchOpt === "header" ? "q-header" : "q-below");
  };
  H.syncSearchInputs = function (q) {
    ["q-header", "q-below"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el && el.value !== q && document.activeElement !== el) el.value = q;
    });
  };

  function renderDrop(root, results, q) {
    var drop = root.querySelector(".search-drop");
    if (!drop) return;
    if (!q.trim()) { drop.hidden = true; drop.innerHTML = ""; return; }
    var html = "";
    if (!results.qa.length && !results.sheets.length) {
      html = '<p class="drop-empty">No questions or halacha sheets matched “' + H.esc(q) + '.” Try another word, or browse by topic.</p>';
    } else {
      if (results.qa.length) {
        html += '<div class="drop-group"><h3>Questions &amp; Answers</h3>';
        results.qa.slice(0, 5).forEach(function (it) {
          html += '<a class="drop-item" href="' + H.qaUrl(it) + '">' +
            "<span>" + H.highlight(H.qaPlain(it.question), q) + '</span><span class="meta">' + H.esc(H.topicLabelList(it.topics)) + "</span></a>";
        });
        html += "</div>";
      }
      if (results.sheets.length) {
        html += '<div class="drop-group"><h3>Halacha Sheets</h3>';
        results.sheets.slice(0, 4).forEach(function (it) {
          html += '<a class="drop-item" href="' + H.sheetUrl(it) + '">' +
            "<span>" + H.highlight(it.title, q) + '</span><span class="meta">' + H.esc(H.sheetMeta(it)) + "</span></a>";
        });
        html += "</div>";
      }
      var total = results.qa.length + results.sheets.length;
      html += '<p class="drop-more"><button type="button" data-open-results>View all ' + total + " result" + (total === 1 ? "" : "s") + " →</button></p>";
    }
    drop.innerHTML = html;
    drop.hidden = false;
  }

  function submitSearch(q) {
    hideDrops();
    if (H.onSearchSubmit) { H.onSearchSubmit(q); return; }
    location.href = base + "index.html?q=" + encodeURIComponent(q.trim());
  }

  document.querySelectorAll("[data-search-root]").forEach(function (root) {
    var input = root.querySelector("input[type='search']");
    var form = root.querySelector("form");
    input.addEventListener("input", function () {
      var other = document.getElementById(input.id === "q-header" ? "q-below" : "q-header");
      if (other) other.value = input.value;
      renderDrop(root, H.searchItems(input.value), input.value);
    });
    input.addEventListener("focus", function () {
      if (input.value.trim()) renderDrop(root, H.searchItems(input.value), input.value);
    });
    form.addEventListener("submit", function (e) { e.preventDefault(); submitSearch(input.value); });
  });

  var mobileMenu = document.getElementById("mobile-menu");
  function setMenuOpen(open) {
    mobileMenu.hidden = !open;
    document.body.classList.toggle("menu-open", open);
    var b = document.querySelector("[data-open-menu]");
    if (b) {
      b.setAttribute("aria-expanded", open ? "true" : "false");
      b.classList.toggle("is-open", open);
      var lbl = b.querySelector(".menu-lbl");
      if (lbl) lbl.textContent = open ? "Close" : "Menu";
    }
    if (open) {
      var header = document.querySelector("header.site");
      if (header) mobileMenu.style.paddingTop = Math.ceil(header.getBoundingClientRect().bottom) + "px";
    }
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-open-results]");
    if (t) { e.preventDefault(); submitSearch(H.visibleSearchInput().value); return; }
    t = e.target.closest("[data-open-menu]");
    if (t) { e.preventDefault(); setMenuOpen(mobileMenu.hidden); return; }
    t = e.target.closest("[data-close-menu]");
    if (t) { e.preventDefault(); setMenuOpen(false); return; }
    if (!e.target.closest(".search")) hideDrops();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (!mobileMenu.hidden) {
      setMenuOpen(false);
      var b = document.querySelector("[data-open-menu]");
      if (b) b.focus();
      return;
    }
    hideDrops();
  });

  /* Topic chips markup, used by sheet and Q&A pages. */
  H.chips = function (ids) {
    return (ids || []).map(function (tid) {
      var t = topicById[tid];
      if (!t) return "";
      var inner = H.esc(t.en) + ' <span lang="he" dir="rtl">' + H.esc(t.he) + "</span>";
      return '<a class="topic-chip" href="' + H.topicUrl(t.id) + '">' + inner + "</a>";
    }).join("");
  };
  H.subChips = function (ids) {
    return (ids || []).map(function (sid) {
      var s = subtopicById[sid];
      if (!s) return "";
      var inner = H.esc(s.en) + ' <span lang="he" dir="rtl">' + H.esc(s.he) + "</span>";
      return '<a class="topic-chip" href="' + H.subtopicUrl(s.id) + '">' + inner + "</a>";
    }).join("");
  };

  /* Share box used by sheet and Q&A pages (Copy link, WhatsApp, Email, Print, native Share). */
  H.shareBoxHtml = function (heading, shareText, url) {
    return '<div class="share" id="share"><h2 class="sc">' + H.esc(heading) + "</h2>" +
      '<button type="button" class="share-btn native" data-share="native" hidden>Share…</button>' +
      '<button type="button" class="share-btn" data-share="copy"><span class="lbl">Copy link</span></button>' +
      '<a class="share-btn" data-share="wa" target="_blank" rel="noopener" href="https://wa.me/?text=' + encodeURIComponent(shareText + " " + url) + '">WhatsApp</a>' +
      '<a class="share-btn" data-share="mail" href="mailto:?subject=' + encodeURIComponent(shareText) + "&body=" + encodeURIComponent(shareText + "\n\n" + url) + '">Email</a>' +
      '<button type="button" class="share-btn" data-share="print">Print</button>' +
      '<p class="share-status" role="status" aria-live="polite"></p></div>';
  };
  H.bindShare = function (root, shareText, url) {
    var box = (root && root.querySelector) ? (root.querySelector(".share") || root) : root;
    if (!box) return;
    var status = box.querySelector(".share-status");
    var nativeBtn = box.querySelector('[data-share="native"]');
    if (navigator.share && nativeBtn) nativeBtn.hidden = false;
    box.addEventListener("click", function (e) {
      var b = e.target.closest("[data-share]");
      if (!b) return;
      var kind = b.getAttribute("data-share");
      if (kind === "native") {
        e.preventDefault();
        navigator.share({ title: shareText, text: shareText, url: url }).catch(function () {});
      } else if (kind === "copy") {
        e.preventDefault();
        var done = function () {
          b.classList.add("ok");
          var lbl = b.querySelector(".lbl");
          if (lbl) lbl.textContent = "Copied ✓";
          if (status) status.textContent = "Link copied to the clipboard.";
          setTimeout(function () {
            b.classList.remove("ok");
            if (lbl) lbl.textContent = "Copy link";
            if (status) status.textContent = "";
          }, 2200);
        };
        function fallback() {
          var ta = document.createElement("textarea");
          ta.value = url;
          ta.setAttribute("readonly", "");
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand("copy"); } catch (err) {}
          document.body.removeChild(ta);
          done();
        }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, fallback);
        else fallback();
      } else if (kind === "print") {
        e.preventDefault();
        window.print();
      }
    });
  };

  /* Sefaria (and later, other) source links. In sheet HTML:
     {{sefaria:Shulchan_Arukh,_Yoreh_De'ah.289.6|(<i>Y.D.</i> 289:6)}}
     The link covers only the parenthetical reference, never the sefer name. */
  H.SEFARIA_BASE = "https://www.sefaria.org/";
  H.sefariaAnchor = function (ref, labelHtml) {
    var href = H.SEFARIA_BASE + String(ref || "").replace(/^\/+/, "");
    return '<a class="sefaria" href="' + H.esc(href) + '" target="_blank" rel="noopener noreferrer">' +
      labelHtml + "</a>";
  };
  H.expandSefaria = function (html) {
    return String(html || "").replace(/\{\{sefaria:([^|}]+)\|([\s\S]*?)\}\}/g, function (_, ref, label) {
      return H.sefariaAnchor(ref.trim(), label);
    });
  };

  /* Q&A text taken from a sheet keeps the sheet's HTML (<p>, <i>, <b>, Hebrew
     spans, he-quote blocks, {{sefaria:...}} links). Plain-text answers (older
     entries, paragraphs separated by blank lines) are escaped and split into <p>s. */
  H.isRichText = function (str) { return /<\/?(p|div|span|i|b|br|ul|ol|li|h\d)\b/i.test(String(str || "")); };
  H.qaHtml = function (str) {
    str = String(str == null ? "" : str);
    if (H.isRichText(str)) return H.expandSefaria(str);
    return str.split(/\n\s*\n/).map(function (para) { return para.trim(); }).filter(Boolean)
      .map(function (para) { return "<p>" + H.expandSefaria(H.esc(para)).replace(/\n/g, "<br>") + "</p>"; }).join("");
  };
  /* Plain text of a Q&A question or answer, without HTML or {{sefaria:...}} markup
     (a Sefaria link keeps its visible label). */
  H.qaPlain = function (str) {
    var html = H.expandSefaria(String(str == null ? "" : str))
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<\/(p|div|li|h\d|blockquote)>/gi, " ");
    var d = document.createElement("div"); d.innerHTML = html;
    return (d.textContent || "").replace(/\s+/g, " ").trim();
  };
  H.qaSheetLink = function (it) {
    if (!it || it.sheetId == null || it.sheetId === "") return "";
    var s = H.sheetById(String(it.sheetId));
    if (!s) return "";
    var label = String(s.id) === "sefira" ? "From the Sefira Halacha Sheet" : "From Halacha Sheet " + H.sheetNo(s);
    return '<p class="qa-from"><a class="u" href="' + H.sheetUrl(s) + '">' + H.esc(label) + "</a></p>";
  };

  /* Placeholder body for sheets that only have an excerpt (sample data). */
  H.sheetBody = function (s) {
    if (s.body) return H.expandSefaria(s.body);
    return '<p class="dc">' + H.esc(s.excerpt) + "</p>" +
      "<h3>Sample section (placeholder)</h3>" +
      "<p>The full paper will appear here once the Word document is converted. Each paper fits on one page: a short opening, the halachic discussion with its sources in footnotes, and a bottom line.<sup>1</sup> This sample paragraph stands in for that discussion and is not a psak.<sup>2</sup></p>" +
      '<p class="q">Q: A sample follow-up question would appear here.</p>' +
      "<p>A sample answer to the follow-up would appear here, with its own source.<sup>3</sup></p>" +
      '<div class="bl"><b>Bottom line</b><ul><li>Sample bottom-line point (placeholder).</li><li>Sample bottom-line point (placeholder).</li><li>Ask your rav for a personal ruling.</li></ul></div>' +
      '<div class="fn"><p><sup>1</sup>Source placeholder.</p><p><sup>2</sup>Source placeholder.</p><p><sup>3</sup>Source placeholder.</p></div>';
  };
  H.mastHtml = function (s, tag) {
    tag = tag || "h1";
    var p = H.sheetParsha(s);
    var right = (p ? H.esc(p.en) + " · " : "") + H.esc(H.fmtSheetDate(s));
    return '<div class="mast"><div class="row sc"><span>' + H.sheetNo(s) + "</span><span lang=\"he\">בס״ד</span><span>" +
      right + '</span></div><div class="t">Have You Ever Wondered<span>…</span></div></div>' +
      "<" + tag + ' class="sheet-title" id="sheet-title">' + H.esc(s.title).replace(/\?$/, "<em>?</em>") + "</" + tag + ">";
  };
})();
