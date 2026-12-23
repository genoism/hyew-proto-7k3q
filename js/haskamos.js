/* Haskamos page only: open a larger version of a haskama letter or photo in
 * an on-page modal. Without JS, the links still open the image file. */
(function () {
  "use strict";
  if (document.body.getAttribute("data-page") !== "haskamos") return;
  var links = Array.prototype.slice.call(document.querySelectorAll("a.hk-zoom"));
  if (!links.length || typeof HTMLDialogElement === "undefined") return;

  var dlg = document.createElement("dialog");
  dlg.className = "hk-modal";
  dlg.setAttribute("aria-label", "Enlarged image");
  dlg.innerHTML =
    '<div class="hk-modal-inner">' +
      '<button type="button" class="hk-modal-close" aria-label="Close enlarged image">' +
        '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>' +
      '</button>' +
      '<img class="hk-modal-img" alt="">' +
    '</div>';
  document.body.appendChild(dlg);
  var img = dlg.querySelector(".hk-modal-img");
  var closeBtn = dlg.querySelector(".hk-modal-close");
  var opener = null;

  function open(a) {
    var thumb = a.querySelector("img");
    opener = a;
    img.src = a.getAttribute("href");
    img.alt = thumb ? thumb.getAttribute("alt") || "" : "";
    dlg.showModal();
    document.documentElement.classList.add("hk-modal-open");
    closeBtn.focus();
  }
  function close() { if (dlg.open) dlg.close(); }

  links.forEach(function (a) {
    a.addEventListener("click", function (e) {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      open(a);
    });
  });
  closeBtn.addEventListener("click", close);
  /* A click on the backdrop lands on the <dialog> itself, outside the inner box */
  dlg.addEventListener("click", function (e) {
    if (e.target === dlg) { close(); return; }
    var inner = dlg.querySelector(".hk-modal-inner");
    var r = inner.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
  });
  dlg.addEventListener("close", function () {
    document.documentElement.classList.remove("hk-modal-open");
    img.removeAttribute("src");
    if (opener) { opener.focus(); opener = null; }
  });
})();
