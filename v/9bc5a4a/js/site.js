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
  /* ---------- search engine (MiniSearch) ----------
   * Relevance-ranked search over Q&As and halacha sheets. Handles natural
   * questions (filler words ignored, partial matches fill in), typos, English
   * word forms, Hebrew (with or without niqqud), and Ashkenazi/Sephardi
   * transliterations. "Quoted phrases" must appear word for word.
   * If js/minisearch.min.js failed to load, the old exact-phrase search is used. */
  var SEARCH_STOP = {};
  ("a an and are as at be by can could did do does for from get had has have how i if in into is it its may me might must my of on one or our should so some that the their them there these they this to us was we were what when where which who why will with would you your")
    .split(" ").forEach(function (w) { SEARCH_STOP[w] = 1; });

  /* Transliteration variants -> one canonical key (applied at index and query time). */
  var SEARCH_CANON = (function () {
    var groups = {
      shabbos: "shabbos shabbat shabos shabat sabbath shabbath shabbats",
      chanukah: "chanukah chanuka hanukkah hanukah hanuka chanukkah chanukka hannukah",
      pesach: "pesach passover pesah pesakh",
      sukkos: "sukkos sukkot succos succot sukkoth succos succoth sukkah succah sukkot",
      shavuos: "shavuos shavuot shavuous shavuoth",
      hashanah: "hashanah hashana hashono",
      purim: "purim",
      bracha: "bracha brocha beracha brachos brochos berachos brachot berachot brocho brachah berachah brochos",
      tefillah: "tefillah tefilah tefila tefilla tefillas tefilat tefillat tefillos tefilot tefillos tfillah tefillos",
      kashrus: "kashrus kashrut kosher",
      tzitzis: "tzitzis tzitzit tzitzith tsitsit",
      tefillin: "tefillin tefilin tfillin",
      mezuzah: "mezuzah mezuza mezuzos mezuzot mezuzahs",
      daven: "daven davening davened davens davenen davnen",
      minyan: "minyan minyanim minyon",
      halacha: "halacha halakha halachah halachos halakhot halachot halakhah",
      mitzvah: "mitzvah mitzva mitzvos mitzvot mitzvoth mitzvot",
      minhag: "minhag minhagim",
      tzedakah: "tzedakah tzedaka tsedakah charity tzedoko",
      chametz: "chametz chometz hametz chometz chameitz",
      matzah: "matzah matza matzo matzos matzot matzoh matzahs",
      kiddush: "kiddush kidush kidush",
      havdalah: "havdalah havdala havdolo",
      muktzah: "muktzah muktza muktzeh muktze muktzo",
      eruv: "eruv eiruv eruvin eiruvin",
      mikvah: "mikvah mikveh mikva mikve",
      shul: "shul synagogue shuls synagogues",
      tallis: "tallis tallit talis talit tallit tallesim",
      challah: "challah challa hallah challos challot",
      seudah: "seudah seuda seudas seudat seudos seudot",
      berurah: "berurah berura brurah brura",
      mishnah: "mishnah mishna mishnayos mishnayot",
      shulchan: "shulchan shulhan",
      aruch: "aruch arukh",
      bshishim: "bshishim beshishim bshishim bshishim",
      yomtov: "yomtov yontev yontif"
    };
    var m = {};
    Object.keys(groups).forEach(function (k) { groups[k].split(" ").forEach(function (v) { if (!(v in m)) m[v] = k; }); });
    return m;
  })();

  var HEB_MARKS = /[\u0591-\u05C7]/g;
  var INNER_MARKS = /['\u2018\u2019\u02BC\u05F3"\u201C\u201D\u05F4\u0060\u00B4]/g;
  /* Lower-case, drop niqqud/cantillation and apostrophes/gershayim inside words. */
  function searchNorm(s) {
    return String(s == null ? "" : s).toLowerCase().normalize("NFC").replace(HEB_MARKS, "").replace(INNER_MARKS, "");
  }
  function searchTokens(s) {
    return searchNorm(s).match(/[\u05D0-\u05EAa-z0-9\u05F0-\u05F2]+/g) || [];
  }
  var VOWEL = /[aeiouy]/;
  /* Light English stemmer: plurals and -ing/-ed, silent -e, doubled consonants. */
  function searchStem(w) {
    if (w.length <= 3 || !/^[a-z]+$/.test(w)) return w;
    var b;
    if (/ies$/.test(w) && w.length > 4) w = w.slice(0, -3) + "y";
    else if (/(ches|shes|sses|xes|zes)$/.test(w)) w = w.slice(0, -2);
    else if (/[^s]s$/.test(w) && !/us$/.test(w)) w = w.slice(0, -1);
    else if (/ing$/.test(w) && w.length > 5) {
      b = w.slice(0, -3);
      if (b.length >= 3 && /[^aeiou][aeiou][^aeiouwxy]$/.test(b)) b += "e"; /* making -> make */
      w = b;
    } else if (/ied$/.test(w) && w.length > 4) w = w.slice(0, -3) + "y";
    else if (/ed$/.test(w) && w.length > 4 && !/(eed)$/.test(w)) {
      b = w.slice(0, -2);
      if (b.length >= 3 && /[^aeiou][aeiou][^aeiouwxy]$/.test(b)) b += "e"; /* saved -> save */
      w = b;
    }
    if (/([b-df-hj-np-tv-z])\1$/.test(w) && w.length > 3) w = w.slice(0, -1); /* squeezing -> squeezz */
    if (/e$/.test(w) && w.length > 3 && VOWEL.test(w.slice(0, -1))) w = w.slice(0, -1); /* squeeze -> squeez */
    if (/([b-df-hj-np-tv-z])\1$/.test(w) && w.length > 3) w = w.slice(0, -1);
    if (/i$/.test(w) && w.length > 3) w = w.slice(0, -1) + "y"; /* parties -> parti -> party */
    return w;
  }
  function searchProcess(tok) {
    tok = searchNorm(tok);
    if (!tok) return null;
    if (SEARCH_CANON[tok]) return SEARCH_CANON[tok];
    var s = searchStem(tok);
    return SEARCH_CANON[s] || s;
  }
  H.searchProcess = searchProcess;
  H.searchTokens = searchTokens;

  /* Split a raw query into "quoted phrases" and the remaining free text. */
  function parseQuery(q) {
    var phrases = [], rest = String(q || "");
    rest = rest.replace(/["\u201C\u201D]([^"\u201C\u201D]+)["\u201C\u201D]/g, function (_, p) { if (p.trim()) phrases.push(p.trim()); return " "; });
    /* an unmatched opening quote: treat the rest as a phrase being typed */
    var open = rest.search(/["\u201C]/);
    if (open !== -1) { var tail = rest.slice(open + 1).trim(); if (tail) phrases.push(tail); rest = rest.slice(0, open); }
    return { phrases: phrases, text: rest };
  }
  /* Processed, de-duplicated query terms; stop words dropped unless nothing else is left. */
  function queryTerms(text) {
    var raw = searchTokens(text), keep = raw.filter(function (t) { return !SEARCH_STOP[t]; });
    if (!keep.length) keep = raw;
    var out = [];
    keep.forEach(function (t) { var p = searchProcess(t); if (p && out.indexOf(p) === -1) out.push(p); });
    return out;
  }
  /* Phrase comparison form: normalized, punctuation -> spaces, apostrophes removed. */
  function phraseForm(s) {
    return " " + searchNorm(s).replace(/[^a-z0-9\u05D0-\u05EA\u05F0-\u05F2]+/g, " ").trim() + " ";
  }

  var qaIndex = null, sheetIndex = null, qaDocs = {}, sheetDocs = {};
  function buildIndexes() {
    if (qaIndex || !window.MiniSearch) return;
    var MS = window.MiniSearch;
    var opts = { tokenize: searchTokens, processTerm: searchProcess };
    qaIndex = new MS({ fields: ["question", "topics", "answer"], tokenize: opts.tokenize, processTerm: opts.processTerm });
    (H.qa || []).forEach(function (it) {
      var topics = (it.topics || []).map(H.topicName);
      (it.subtopics || []).forEach(function (sid) { var s = subtopicById[sid]; if (s) topics.push(s.en, s.he); });
      var d = { id: it.id, question: H.qaPlain(it.question), topics: topics.join(" "), answer: H.qaPlain(it.answer) };
      /* the slug spells out the question in transliteration (e.g. bitul-bshishim) */
      d._phrase = phraseForm(d.question + " " + d.topics + " " + d.answer + " " + String(it.slug || "").replace(/-/g, " "));
      qaDocs[it.id] = { item: it, doc: d };
      qaIndex.add(d);
    });
    sheetIndex = new MS({ fields: ["title", "excerpt", "body", "meta"], tokenize: opts.tokenize, processTerm: opts.processTerm });
    H.sortedSheets().forEach(function (it) {
      var p = H.sheetParsha(it);
      var meta = [it.year, H.sheetNo(it), "No. " + it.number];
      if (p) meta.push(p.en, p.he);
      var d = { id: String(it.id), title: it.title || "", excerpt: H.plain(H.expandSefaria ? H.expandSefaria(it.excerpt || "") : (it.excerpt || "")), body: H.sheetText(it), meta: meta.join(" ") };
      d._phrase = phraseForm(d.title + " " + d.excerpt + " " + d.body + " " + d.meta);
      sheetDocs[String(it.id)] = { item: it, doc: d };
      sheetIndex.add(d);
    });
  }

  var SEARCH_OPTS_FUZZY = function (t) { return t.length > 4 ? 0.2 : false; };
  /* Run one index with combineWith "AND" or "OR" (or, when the query is only
     quoted phrases, every document), apply quoted-phrase filters, and put
     documents containing the whole query word for word first. */
  function runIndex(index, docs, terms, phrases, boosts, phraseText, combine) {
    var sopts = { prefix: true, fuzzy: SEARCH_OPTS_FUZZY, boost: boosts };
    var hits;
    if (terms.length) hits = index.search(terms.join(" "), Object.assign({ combineWith: combine || "AND" }, sopts));
    else hits = Object.keys(docs).map(function (id) { return { id: id, score: 0 }; });
    var seen = {}, list = [];
    hits.forEach(function (r) {
      var id = String(r.id);
      if (seen[id]) return;
      var d = docs[id].doc;
      for (var i = 0; i < phrases.length; i++) if (d._phrase.indexOf(phraseForm(phrases[i])) === -1) return;
      seen[id] = 1;
      list.push({ id: id, item: docs[id].item, exact: phraseText ? d._phrase.indexOf(phraseText) !== -1 : false });
    });
    /* Stable: exact full-phrase matches first, otherwise MiniSearch relevance order. */
    var exact = list.filter(function (x) { return x.exact; }), rest = list.filter(function (x) { return !x.exact; });
    return exact.concat(rest).map(function (x) { return x.item; });
  }

  function legacySearchItems(q) {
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
  }
  H.searchItems = function (q) {
    if (!q || !String(q).trim()) return { qa: [], sheets: [] };
    if (!window.MiniSearch) return legacySearchItems(q);
    buildIndexes();
    var pq = parseQuery(q);
    var terms = queryTerms(pq.text);
    var phraseText = pq.phrases.length ? null : phraseForm(q);
    if (phraseText === "  ") phraseText = null;
    /* a phrase of only stop words ("the") is still a useful verbatim signal */
    var qaBoost = { question: 4, topics: 3, answer: 1 }, sheetBoost = { title: 4, excerpt: 2.5, meta: 2, body: 1 };
    /* AND first: if anything matches every meaningful word, show only those.
       Only when nothing matches all the words, fall back to OR partial matches
       (top 10 Q&As and top 10 sheets). */
    var qa = runIndex(qaIndex, qaDocs, terms, pq.phrases, qaBoost, phraseText, "AND");
    var sheets = runIndex(sheetIndex, sheetDocs, terms, pq.phrases, sheetBoost, phraseText, "AND");
    if (terms.length && qa.length + sheets.length === 0) {
      qa = runIndex(qaIndex, qaDocs, terms, pq.phrases, qaBoost, phraseText, "OR").slice(0, 10);
      sheets = runIndex(sheetIndex, sheetDocs, terms, pq.phrases, sheetBoost, phraseText, "OR").slice(0, 10);
    }
    return { qa: qa, sheets: sheets };
  };

  /* ---------- highlighting for search results ----------
   * Marks each query word (and quoted phrase) where it appears as a whole word,
   * ignoring case, niqqud and apostrophe style; falls back to words that share
   * the query word's stem or canonical transliteration. */
  function hlNeedles(q) {
    var pq = parseQuery(q), out = [];
    pq.phrases.forEach(function (p) {
      out.push({ text: p, phrase: true });
      /* also mark the phrase's words (and their Hebrew / transliterated forms) */
      searchTokens(p).forEach(function (t) { if (!SEARCH_STOP[t]) out.push({ text: t, phrase: false }); });
    });
    var raw = searchTokens(pq.text), keep = raw.filter(function (t) { return !SEARCH_STOP[t]; });
    if (!keep.length) keep = raw;
    keep.forEach(function (t) { out.push({ text: t, phrase: false }); });
    return out;
  }
  function wordPattern(w) {
    /* allow niqqud and apostrophes between the letters */
    var chars = Array.from(searchNorm(w)).filter(function (c) { return /[a-z0-9\u05D0-\u05EA\u05F0-\u05F2]/.test(c); });
    if (!chars.length) return "";
    return chars.map(reEsc).join("[\\u0591-\\u05C7'\\u2019\\u05F3\"\\u05F4]*");
  }
  function phrasePattern(p) {
    return searchTokens(p).map(wordPattern).filter(Boolean).join("[^\\p{L}\\p{N}]+");
  }
  var HL_WORD = /[\u0591-\u05C7\u05D0-\u05EA\u05F0-\u05F2a-zA-Z0-9'\u2019\u05F3]+/g;
  function matchRanges(text, q) {
    var needles = hlNeedles(q), ranges = [], missing = [];
    needles.forEach(function (n) {
      var pat = n.phrase ? phrasePattern(n.text) : wordPattern(n.text);
      if (!pat) return;
      var re, found = false;
      try { re = new RegExp("(^|[^\\p{L}\\p{N}])(" + pat + ")(?![\\p{L}\\p{N}])", "giu"); } catch (e) { return; }
      var m;
      while ((m = re.exec(text))) {
        var s = m.index + m[1].length;
        ranges.push([s, s + m[2].length]); found = true;
        if (m[2].length === 0) re.lastIndex++;
      }
      var p = searchProcess(n.text);
      if (p) missing.push({ p: p, found: found });
    });
    /* Words that didn't appear literally (typo, other word form, other
       transliteration, or the Hebrew word): mark words with the same processed
       form, a close spelling, or a Hebrew spelling of the same term. */
    var todo = missing.filter(function (x) { return !x.found || HEB_EQUIV[x.p]; });
    if (todo.length) {
      var m2;
      HL_WORD.lastIndex = 0;
      while ((m2 = HL_WORD.exec(text))) {
        var w = m2[0], pw = searchProcess(w);
        if (!pw) continue;
        var heb = /[\u05D0-\u05EA]/.test(w);
        var hit = todo.some(function (x) {
          var t = x.p;
          if (pw === t) return true;
          if (heb && HEB_EQUIV[t] && HEB_EQUIV[t].test(searchNorm(w))) return true;
          if (x.found) return false;
          if (t.length >= 3 && pw.indexOf(t) === 0) return true; /* prefix while typing */
          if (t.length > 4 && !heb) { var d = editDistance(t, pw); return d <= Math.max(1, Math.floor(t.length * 0.2)) && pw[0] === t[0]; }
          return false;
        });
        if (hit) ranges.push([m2.index, m2.index + w.length]);
      }
    }
    ranges.sort(function (a, b) { return a[0] - b[0]; });
    var merged = [];
    ranges.forEach(function (r) {
      var last = merged[merged.length - 1];
      if (last && r[0] <= last[1]) last[1] = Math.max(last[1], r[1]); else merged.push([r[0], r[1]]);
    });
    return merged;
  }
  /* Hebrew spellings that correspond to canonical transliterations (highlighting only). */
  var HEB_EQUIV = {
    shabbos: /^שבת$/, chanukah: /^חנ[ו]?כה$/, bshishim: /^ב?ש[י]?ש[י]?ם$/, pesach: /^פסח$/, sukkos: /^ס[ו]?כ[ו]?ת$/,
    shavuos: /^שבע[ו]?ת$/, purim: /^פ[ו]רים$/, bracha: /^ברכ[הו]ת?$/, tefillah: /^[ה]?תפ[י]?ל[הת]$/, tefillin: /^תפ[י]?ל[י]?ן$/,
    tzitzis: /^צ[י]?צ[י]?ת$/, mezuzah: /^מז[ו]ז[הת]$/, minyan: /^מנ[י]?ן$/, halacha: /^הלכ[הת]$/, mitzvah: /^מצ[ו][הת]$/,
    tzedakah: /^צדקה$/, chametz: /^חמץ$/, matzah: /^מצ[הו]ת$/, kiddush: /^ק[י]?ד[ו]ש$/, havdalah: /^הבדלה$/,
    mikvah: /^מק[ו]ה$/, tallis: /^טל[י]?ת$/, challah: /^חלה$/, seudah: /^סע[ו]ד[הת]$/, mishnah: /^משנ[הי]/, daven: /^מתפלל/
  };
  function editDistance(a, b) {
    var m = a.length, n = b.length, prev = [], cur = [], i, j;
    for (j = 0; j <= n; j++) prev[j] = j;
    for (i = 1; i <= m; i++) {
      cur[0] = i;
      for (j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      for (j = 0; j <= n; j++) prev[j] = cur[j];
    }
    return prev[n];
  }
  H.highlight = function (text, q) {
    text = String(text == null ? "" : text);
    if (!q || !q.trim()) return H.esc(text);
    var ranges = matchRanges(text, q), out = "", pos = 0;
    ranges.forEach(function (r) { out += H.esc(text.slice(pos, r[0])) + "<mark>" + H.esc(text.slice(r[0], r[1])) + "</mark>"; pos = r[1]; });
    return out + H.esc(text.slice(pos));
  };
  H.queryInText = function (text, q) { return !!q && !!q.trim() && matchRanges(String(text || ""), q).length > 0; };
  /* A short excerpt around the first matched query word, for results pages */
  H.snippet = function (text, q, len) {
    len = len || 170;
    text = String(text || "");
    if (!q || !q.trim()) return "";
    var ranges = matchRanges(text, q); if (!ranges.length) return "";
    var at = ranges[0][0];
    var start = Math.max(0, at - Math.floor(len / 2));
    if (start > 0) { var sp = text.indexOf(" ", start); if (sp !== -1 && sp < at) start = sp + 1; }
    var end = Math.min(text.length, start + len);
    if (end < text.length) { var sp2 = text.lastIndexOf(" ", end); if (sp2 > at) end = sp2; }
    return (start > 0 ? "\u2026 " : "") + H.highlight(text.slice(start, end), q) + (end < text.length ? " \u2026" : "");
  };
})();
