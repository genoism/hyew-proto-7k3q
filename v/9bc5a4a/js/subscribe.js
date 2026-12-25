/* Weekly Halacha sheet signup.
   Used by the Subscribe page (#subscribe-form) and the homepage newsletter box (#sub-form).
   Signups are posted to FormSubmit, which emails each one (with its date) to the site's
   private inbox. No subscriber data is stored in this repository. */
(function () {
  "use strict";
  var ENDPOINT = "https://formsubmit.co/ajax/e86ab01d98f53be7d3043431510303fe";
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  var MSG_OK = "Thank you for subscribing. You’ll receive an email when the next Halacha sheet is added.";
  var MSG_ERR = "Sorry, your signup could not be saved right now. Please try again in a few minutes.";
  var MSG_BAD = "Please enter a valid email address.";

  function send(data) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 120000) : null;
    return fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (res) {
      if (timer) clearTimeout(timer);
      return res.json().catch(function () { return {}; }).then(function (j) {
        // FormSubmit returns success as the string "true" / "false".
        var ok = res.ok && (j.success === true || j.success === "true");
        if (!ok) throw new Error(j.message || ("HTTP " + res.status));
        return j;
      });
    }, function (err) { if (timer) clearTimeout(timer); throw err; });
  }

  function payload(email, name, source, honey) {
    var d = {
      email: email,
      _subject: "HYEW new subscriber",
      _template: "table",
      _captcha: "false",
      source: source,
      page: location.href.split("#")[0]
    };
    if (name) d.name = name;
    if (honey) d._honey = honey;
    return d;
  }

  /* ---------- Subscribe page ---------- */
  var form = document.getElementById("subscribe-form");
  if (form) {
    var emailEl = form.elements.email;
    var nameEl = form.elements.name;
    var err = document.getElementById("e-email");
    var status = document.getElementById("s-status");
    var btn = form.querySelector("button[type=submit]");
    function checkEmail() {
      var ok = EMAIL_RE.test(emailEl.value.trim());
      err.hidden = ok;
      emailEl.setAttribute("aria-invalid", ok ? "false" : "true");
      if (ok) emailEl.removeAttribute("aria-describedby"); else emailEl.setAttribute("aria-describedby", "e-email");
      return ok;
    }
    emailEl.addEventListener("blur", function () { if (emailEl.value.trim() || emailEl.getAttribute("aria-invalid")) checkEmail(); });
    emailEl.addEventListener("input", function () { if (emailEl.getAttribute("aria-invalid") === "true") checkEmail(); });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!checkEmail()) { emailEl.focus(); status.hidden = true; return; }
      var honey = form.elements._honey ? form.elements._honey.value : "";
      btn.disabled = true;
      status.hidden = false;
      status.className = "f-status";
      status.textContent = "Subscribing… this can take up to a minute.";
      send(payload(emailEl.value.trim(), nameEl ? nameEl.value.trim() : "", form.getAttribute("data-source") || "Subscribe page", honey)).then(function () {
        status.className = "f-status ok";
        status.textContent = MSG_OK;
        form.reset();
        emailEl.removeAttribute("aria-invalid");
      }).catch(function () {
        status.className = "f-status err";
        status.textContent = MSG_ERR;
      }).then(function () { btn.disabled = false; });
    });
  }

  /* ---------- Homepage newsletter box ---------- */
  var home = document.getElementById("sub-form");
  if (home) {
    var hEmail = document.getElementById("sub-email");
    var note = document.getElementById("sub-note");
    var hBtn = home.querySelector("button[type=submit]");
    var defaultNote = note.textContent;
    home.setAttribute("novalidate", "");
    hEmail.addEventListener("input", function () { if (hEmail.getAttribute("aria-invalid") === "true") { hEmail.removeAttribute("aria-invalid"); note.textContent = defaultNote; note.classList.remove("err"); } });
    home.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = hEmail.value.trim();
      if (!EMAIL_RE.test(v)) {
        hEmail.setAttribute("aria-invalid", "true");
        note.textContent = MSG_BAD;
        note.classList.add("err");
        hEmail.focus();
        return;
      }
      hEmail.removeAttribute("aria-invalid");
      hBtn.disabled = true;
      note.classList.remove("err", "ok");
      note.textContent = "Subscribing… this can take up to a minute.";
      send(payload(v, "", "Homepage", "")).then(function () {
        note.textContent = MSG_OK;
        note.classList.add("ok");
        home.reset();
      }).catch(function () {
        note.textContent = MSG_ERR;
        note.classList.add("err");
      }).then(function () { hBtn.disabled = false; });
    });
  }
})();
