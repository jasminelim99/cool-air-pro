/*
 * CoolAir Pro: shared site script
 * Renders the reusable header/footer, fills contact details from
 * js/config.js, builds the WhatsApp links and runs the quote card.
 * Bookings are WhatsApp-only: nothing is sent to or saved on a server.
 * No dependencies.
 */
(function () {
  "use strict";

  var CFG = window.COOLAIR_CONFIG || {};
  var C = CFG.contact || {};
  var MSG = CFG.whatsappMessages || {};
  var BRAND = CFG.brandName || "CoolAir Pro";
  var AREA = CFG.serviceArea || "Miri, Sarawak";
  var ICONS = "assets/icons.svg";
  var PLACEHOLDER = "To be updated";

  /* ---------- helpers ---------- */
  function icon(id, cls) {
    return '<svg class="icon ' + (cls || "") + '" aria-hidden="true" focusable="false"><use href="' + ICONS + "#" + id + '"></use></svg>';
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function digits(s) { return String(s || "").replace(/\D/g, ""); }
  var WA = digits(C.whatsapp);
  function hasWhatsApp() { return /^\d{8,15}$/.test(WA); }
  function telHref(p) { return "tel:" + String(p).replace(/[^\d+]/g, ""); }

  // WhatsApp number as people read it: reuse the phone display if it is the same number.
  function whatsappDisplay() {
    var local = WA.indexOf("60") === 0 ? "0" + WA.slice(2) : WA;
    if (C.phone && digits(C.phone) === local) return C.phone;
    return "+" + WA;
  }

  // Pre-filled WhatsApp messages
  function generalText() { return MSG.general || "Hi, I'd like to enquire about your aircond services in Miri."; }
  function waLink(text) { return "https://wa.me/" + WA + (text ? "?text=" + encodeURIComponent(text) : ""); }

  var toastEl, toastTimer;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-visible"); }, 3500);
  }

  var LOGO =
    '<svg class="brand-mark" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="14" fill="#17365D"/>' +
    '<g fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><rect x="12" y="16" width="40" height="18" rx="4"/><path d="M19 27h26"/></g>' +
    '<g fill="none" stroke="#7FB8E3" stroke-width="3.6" stroke-linecap="round"><path d="M22 41c0 3 2 4 2 7M32 41c0 3 2 4 2 7M42 41c0 3 2 4 2 7"/></g></svg>';

  var NAV = [
    { id: "home", label: "Home", href: "index.html" },
    { id: "services", label: "Services", href: "services.html" },
    { id: "about", label: "About Us", href: "about.html" },
    { id: "contact", label: "Contact", href: "contact.html" }
  ];
  // "Book a Service" opens the quote card on the Contact page.
  var BOOK_ATTRS = 'href="contact.html#quote" data-quote';
  var ON_CONTACT = document.body.getAttribute("data-page") === "contact";
  // Service name <-> short key used in links (contact.html?service=repair#quote)
  var SERVICE_KEYS = {
    "Aircond Cleaning": "cleaning",
    "Chemical Cleaning": "chemical-cleaning",
    "Aircond Repair": "repair",
    "Aircond Installation": "installation"
  };

  /* ---------- setup banner ---------- */
  function renderSetupBanner() {
    if (!CFG.showSetupBanner) return;
    var missing = [];
    if (!C.phone) missing.push("phone number");
    if (!hasWhatsApp()) missing.push("WhatsApp number");
    if (!C.email) missing.push("email");
    if (!missing.length) return;
    var el = document.createElement("div");
    el.className = "setup-banner";
    el.setAttribute("role", "note");
    el.innerHTML = '<div class="container">' + icon("i-info") +
      "<span><strong>Website preview:</strong> still to be set up: " + esc(missing.join(", ")) + ".</span></div>";
    document.body.insertBefore(el, document.body.firstChild);
  }

  /* ---------- header ---------- */
  function renderHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;
    var page = document.body.getAttribute("data-page");
    var links = NAV.map(function (n) {
      return '<li><a class="nav-link" href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : "") + ">" + n.label + "</a></li>";
    }).join("");

    host.className = "site-header";
    host.innerHTML =
      '<a class="skip-link" href="#main">Skip to content</a>' +
      '<div class="container nav-wrap">' +
        '<a class="brand" href="index.html" aria-label="' + esc(BRAND) + ' home">' + LOGO +
          '<span class="brand-text"><span class="brand-name">' + esc(BRAND) + '</span><span class="brand-sub">' + esc(CFG.category || "Aircond Services") + "</span></span></a>" +
        '<a class="btn btn-primary btn-sm header-cta" ' + BOOK_ATTRS + ">Book a Service</a>" +
        '<button class="nav-toggle" type="button" aria-controls="primary-nav" aria-expanded="false">' +
          '<span class="sr-only">Menu</span>' + icon("i-menu", "i-open") + icon("i-close", "i-close") +
        "</button>" +
        '<nav id="primary-nav" class="primary-nav" aria-label="Main">' +
          "<ul>" + links + "</ul>" +
          '<a class="btn btn-primary nav-book" ' + BOOK_ATTRS + ">Book a Service</a>" +
        "</nav>" +
      "</div>";

    var toggle = host.querySelector(".nav-toggle");
    var nav = host.querySelector(".primary-nav");
    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    }
    toggle.addEventListener("click", function () { setOpen(toggle.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
    window.matchMedia("(min-width: 900px)").addEventListener("change", function () { setOpen(false); });
  }

  /* ---------- contact details (shared by footer and contact page) ---------- */
  function phoneHtml() { return C.phone ? '<a href="' + telHref(C.phone) + '">' + esc(C.phone) + "</a>" : '<span class="is-placeholder">' + PLACEHOLDER + "</span>"; }
  function whatsappHtml() { return hasWhatsApp() ? '<a data-whatsapp href="contact.html">' + esc(whatsappDisplay()) + "</a>" : '<span class="is-placeholder">' + PLACEHOLDER + "</span>"; }
  function emailHtml() { return C.email ? '<a href="mailto:' + esc(C.email) + '">' + esc(C.email) + "</a>" : '<span class="is-placeholder">' + PLACEHOLDER + "</span>"; }
  function areaHtml() { return esc(C.address && C.address !== AREA ? C.address + ", " + AREA : AREA); }
  function hoursHtml() {
    var h = CFG.businessHours || [];
    return h.length ? h.map(esc).join("<br>") : "";
  }

  /* ---------- footer ---------- */
  function renderFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    var line = function (ic, label, value) {
      return "<li>" + icon(ic) + '<span><span class="footer-label">' + label + ":</span> " + value + "</span></li>";
    };
    var hours = hoursHtml();
    host.className = "site-footer";
    host.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          '<div class="footer-brand">' +
            '<a class="brand" href="index.html">' + LOGO + '<span class="brand-text"><span class="brand-name">' + esc(BRAND) + '</span><span class="brand-sub">' + esc(CFG.category || "Aircond Services") + "</span></span></a>" +
            "<p>" + esc(CFG.tagline || "") + "</p>" +
            '<a class="btn btn-whatsapp btn-sm" data-whatsapp href="contact.html">' + icon("i-chat") + "WhatsApp Us</a>" +
          "</div>" +
          "<div><h4>Quick Links</h4><ul class=\"footer-links\">" +
            NAV.map(function (n) { return '<li><a href="' + n.href + '">' + n.label + "</a></li>"; }).join("") +
            "<li><a " + BOOK_ATTRS + ">Book a Service</a></li>" +
          "</ul></div>" +
          '<div><h4>Contact</h4><ul class="footer-info">' +
            line("i-phone", "Phone", phoneHtml()) +
            line("i-chat", "WhatsApp", whatsappHtml()) +
            line("i-mail", "Email", emailHtml()) +
            line("i-pin", "Service Area", areaHtml()) +
          "</ul></div>" +
          (hours ? '<div><h4>Business Hours</h4><ul class="footer-info"><li>' + icon("i-clock") + "<span>" + hours + "</span></li></ul></div>" : "") +
        "</div>" +
        '<div class="footer-bottom"><span>&copy; ' + new Date().getFullYear() + " " + esc(BRAND) + ". All rights reserved.</span><span>" +
          esc(CFG.category || "Aircond Services") + " &middot; " + esc(CFG.location || "Miri, Sarawak, Malaysia") + "</span></div>" +
      "</div>";
  }

  /* ---------- contact page bindings ---------- */
  function fillBindings() {
    var map = { phone: phoneHtml, whatsapp: whatsappHtml, email: emailHtml, area: areaHtml, hours: function () { return hoursHtml() || '<span class="is-placeholder">' + PLACEHOLDER + "</span>"; } };
    document.querySelectorAll("[data-bind]").forEach(function (el) {
      var fn = map[el.getAttribute("data-bind")];
      if (fn) el.innerHTML = fn();
    });
  }

  function openWhatsApp(text) {
    if (!hasWhatsApp()) { toast("Our WhatsApp number will be added soon."); return; }
    var url = waLink(text);
    var w = window.open(url, "_blank");
    if (w) { try { w.opener = null; } catch (e) { /* ignore */ } }
    else window.location.href = url;
  }

  /* ---------- WhatsApp links ----------
   * data-whatsapp -> general enquiry message ("WhatsApp Us")
   */
  function wireWhatsApp(root) {
    (root || document).querySelectorAll("[data-whatsapp]").forEach(function (a) {
      if (a.dataset.waWired) return;
      a.dataset.waWired = "1";
      var text = generalText();
      if (hasWhatsApp()) {
        a.href = waLink(text);
        a.target = "_blank";
        a.rel = "noopener";
        if (!a.getAttribute("aria-label") && a.textContent.trim()) a.setAttribute("aria-label", a.textContent.trim() + " (opens WhatsApp)");
      } else {
        a.setAttribute("aria-disabled", "true");
        a.title = "WhatsApp number not added yet";
        a.addEventListener("click", function (e) {
          e.preventDefault();
          toast("Our WhatsApp number will be added soon.");
        });
      }
    });
  }

  /* ---------- booking links ----------
   * data-quote                    -> quote card on the Contact page
   * data-quote data-service="..." -> same, with that service selected
   */
  function wireQuoteLinks(root) {
    (root || document).querySelectorAll("[data-quote]").forEach(function (a) {
      var service = a.getAttribute("data-service");
      var key = SERVICE_KEYS[service];
      a.href = (ON_CONTACT ? "" : "contact.html") + (key && !ON_CONTACT ? "?service=" + key : "") + "#quote";
      if (ON_CONTACT) {
        a.addEventListener("click", function (e) {
          var card = document.getElementById("quote");
          if (!card) return;
          e.preventDefault();
          if (service) selectService(service);
          card.scrollIntoView({ behavior: "smooth", block: "start" });
          if (history.replaceState) history.replaceState(null, "", "#quote");
        });
      }
    });
  }

  /* ---------- quote card (Contact page) ---------- */
  var quoteForm = document.getElementById("quote-form");

  function selectService(name) {
    if (!quoteForm) return;
    var r = quoteForm.querySelector('input[name="service"][value="' + name + '"]');
    if (r) { r.checked = true; updateQuoteFields(); }
  }

  function chosen(name) {
    var r = quoteForm.querySelector('input[name="' + name + '"]:checked');
    return r ? r.value : "";
  }

  function showError(id, show) {
    var el = document.getElementById(id);
    if (el) el.hidden = !show;
  }

  function updateQuoteFields() {
    var service = chosen("service");
    var isRepair = service === "Aircond Repair";
    quoteForm.querySelector('[data-for="units"]').hidden = !service || isRepair;
    quoteForm.querySelector('[data-for="problem"]').hidden = !isRepair;
    if (service) showError("err-service", false);
  }

  function quoteText(d) {
    var lines = [(MSG.quoteIntro || "Hi, I'd like a quote for {service} in Miri.").replace("{service}", d.service)];
    lines.push("Area: " + d.area);
    if (d.problem) lines.push("Problem: " + d.problem);
    if (d.details) lines.push("Details: " + d.details);
    if (d.units) lines.push("Number of units: " + d.units);
    if (d.date) lines.push("Preferred date: " + d.date);
    if (d.time) lines.push("Preferred time: " + d.time);
    lines.push(MSG.quoteClosing || "May I know your availability and pricing?");
    return lines.join("\n");
  }

  // Preferred date: today or later, Monday to Friday (business hours).
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function isoDate(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function parseIso(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
  }
  function dateProblem(v) {
    if (!v) return "";
    var d = parseIso(v);
    if (!d) return "Please choose a valid date.";
    var today = new Date(); today.setHours(0, 0, 0, 0);
    if (d < today) return "Please choose today or a later date.";
    if (d.getDay() === 0 || d.getDay() === 6) return "We're open Monday – Friday. Please choose a weekday.";
    return "";
  }
  function dateLabel(v) {
    var d = parseIso(v);
    var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return days[d.getDay()] + ", " + d.getDate() + " " + months[d.getMonth()] + " " + d.getFullYear();
  }
  // Optional free text: ignore it if it has no letters or digits (e.g. just ",").
  function cleanText(v) {
    var t = String(v || "").trim().replace(/\s+/g, " ");
    return /[A-Za-z0-9\u00C0-\uFFFF]/.test(t) ? t : "";
  }

  function initQuote() {
    if (!quoteForm) return;
    var area = quoteForm.elements.area;
    var problem = quoteForm.elements.problem;
    var details = quoteForm.elements.details;
    var date = quoteForm.elements.date;
    date.min = isoDate(new Date());
    var errDate = document.getElementById("err-date");
    function checkDate() {
      var msg = dateProblem(date.value);
      errDate.textContent = msg;
      errDate.hidden = !msg;
      date.toggleAttribute("aria-invalid", !!msg);
      return !msg;
    }
    date.addEventListener("change", checkDate);

    quoteForm.addEventListener("change", function (e) {
      if (e.target.name === "service") updateQuoteFields();
      if (e.target.name === "units") showError("err-units", false);
      if (e.target === problem && problem.value) showError("err-problem", false);
    });
    area.addEventListener("input", function () { if (area.value.trim()) { showError("err-area", false); area.removeAttribute("aria-invalid"); } });

    var key = (new URLSearchParams(window.location.search).get("service") || "").toLowerCase();
    Object.keys(SERVICE_KEYS).forEach(function (name) { if (SERVICE_KEYS[name] === key) selectService(name); });
    updateQuoteFields();

    quoteForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var service = chosen("service");
      var isRepair = service === "Aircond Repair";
      var d = {
        service: service,
        area: cleanText(area.value),
        units: service && !isRepair ? chosen("units") : "",
        problem: isRepair ? problem.value : "",
        details: isRepair ? cleanText(details.value) : "",
        date: date.value && !dateProblem(date.value) ? dateLabel(date.value) : "",
        time: chosen("time")
      };
      var bad = [];
      if (!d.service) bad.push(["err-service", quoteForm.querySelector('input[name="service"]')]);
      if (!d.area) bad.push(["err-area", area]);
      if (d.service && !isRepair && !d.units) bad.push(["err-units", quoteForm.querySelector('input[name="units"]')]);
      if (isRepair && !d.problem) bad.push(["err-problem", problem]);
      if (!checkDate()) bad.push(["err-date", date]);
      ["err-service", "err-area", "err-units", "err-problem"].forEach(function (id) {
        showError(id, bad.some(function (b) { return b[0] === id; }));
      });
      area.toggleAttribute("aria-invalid", !d.area);
      problem.toggleAttribute("aria-invalid", isRepair && !d.problem);
      if (bad.length) { bad[0][1].focus(); return; }
      openWhatsApp(quoteText(d));
    });
  }

  /* ---------- init ---------- */
  renderSetupBanner();
  renderHeader();
  renderFooter();
  fillBindings();
  wireWhatsApp();
  wireQuoteLinks();
  initQuote();
})();
