/* ==========================================================================
   Funnel configuration — EDIT THESE VALUES before launch.
   Everything that connects to CC360 / HighLevel, checkout, Calendly
   and pricing lives here so the pages never need to be touched.
   ========================================================================== */
window.FUNNEL_CONFIG = {
  // CC360 (HighLevel) → Automation → Workflow → trigger "Inbound Webhook". Paste the URL here.
  // Leave blank while testing: forms will skip sending and just redirect.
  leadWebhook: "",          // free-guide opt-in (index.html)
  applicationWebhook: "",   // "start the conversation" form (join.html)

  // CC360 order-form / checkout URLs
  checkoutMonthly: "",      // first month of the membership
  checkoutThreeMonth: "",   // 3-month package (membership + 2 × 45-min sessions + LinkedIn audit)

  // Prices shown on the page (text only — the real charge is set in CC360)
  priceMonthly: "$—",
  priceThreeMonth: "$—",

  // VA's Calendly link — only shown at the very bottom of the FAQ
  calendlyUrl: "",

  // Phone number for "send me a text to say hi" (international format, digits only, e.g. "13105551234")
  textNumber: "",

  // Optional: YouTube/Vimeo embed URL or .mp4 for the "Are you in a transition?" message on thank-you.html
  qualifierVideoUrl: "",

  // Where the free guide lives (swap for a hosted PDF link if you prefer)
  guideUrl: "guide.html"
};

(function () {
  "use strict";
  var C = window.FUNNEL_CONFIG;

  /* ---------- Attribution: remember UTM + referrer for the whole visit ---------- */
  var ATTR_KEY = "av_attribution";
  function store(key, value) { try { sessionStorage.setItem(key, value); } catch (e) {} }
  function recall(key) { try { return sessionStorage.getItem(key); } catch (e) { return null; } }

  var params = new URLSearchParams(location.search);
  var attribution = {};
  try { attribution = JSON.parse(recall(ATTR_KEY) || "{}"); } catch (e) {}
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "ref"].forEach(function (k) {
    if (params.get(k)) attribution[k] = params.get(k);
  });
  if (!attribution.landing_referrer && document.referrer && document.referrer.indexOf(location.host) === -1) {
    attribution.landing_referrer = document.referrer;
  }
  store(ATTR_KEY, JSON.stringify(attribution));

  // Map traffic source → CC360 contact tag (matches the tag list in FUNNEL-SETUP.md)
  function sourceTag(chosen) {
    var raw = (chosen || attribution.utm_source || attribution.landing_referrer || "").toLowerCase();
    if (/linkedin|lnkd/.test(raw)) return "source: linkedin";
    if (/instagram|ig\b/.test(raw)) return "source: instagram";
    if (/facebook|fb\b/.test(raw)) return "source: facebook";
    if (/whatsapp/.test(raw)) return "source: whatsapp";
    if (/substack/.test(raw)) return "source: substack";
    if (/land.?of.?the.?good/.test(raw)) return "source: land of the good";
    if (/bni/.test(raw)) return "source: bni";
    if (/referr|friend|affiliate|member/.test(raw)) return "source: referral";
    return raw ? "source: other" : "source: direct";
  }

  /* ---------- Fill config-driven content ---------- */
  document.querySelectorAll("[data-price]").forEach(function (el) {
    var v = el.getAttribute("data-price") === "monthly" ? C.priceMonthly : C.priceThreeMonth;
    if (v) el.textContent = v;
  });

  document.querySelectorAll("[data-checkout]").forEach(function (el) {
    var url = el.getAttribute("data-checkout") === "monthly" ? C.checkoutMonthly : C.checkoutThreeMonth;
    if (url) {
      // pass the referral/source along so CC360 can tag the order
      var u = new URL(url, location.href);
      Object.keys(attribution).forEach(function (k) { u.searchParams.set(k, attribution[k]); });
      el.href = u.toString();
    } else {
      el.href = "welcome.html"; // preview mode — no checkout connected yet
    }
  });

  document.querySelectorAll("[data-guide-link]").forEach(function (el) { el.href = C.guideUrl; });

  var cal = document.querySelector("[data-calendly]");
  if (cal) {
    if (C.calendlyUrl) cal.href = C.calendlyUrl;
    else cal.closest("[data-calendly-wrap]").hidden = true;
  }

  var txt = document.querySelector("[data-text-hi]");
  if (txt) {
    if (C.textNumber) txt.href = "sms:+" + C.textNumber + "?&body=" + encodeURIComponent("Hi Dr. Audra! I just joined Crafting Your Next Chapter 👋");
    else txt.closest("[data-text-wrap]").hidden = true;
  }

  var video = document.querySelector("[data-qualifier-video]");
  if (video && C.qualifierVideoUrl) {
    var isFile = /\.(mp4|webm|mov)(\?|$)/i.test(C.qualifierVideoUrl);
    video.innerHTML = isFile
      ? '<video controls playsinline preload="metadata" src="' + C.qualifierVideoUrl + '"></video>'
      : '<iframe src="' + C.qualifierVideoUrl + '" title="A message from Dr. Audra" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
  }

  // Personalise with first name captured on opt-in
  var firstName = recall("av_first_name");
  if (firstName) {
    document.querySelectorAll("[data-first-name]").forEach(function (el) { el.textContent = firstName; });
  }

  /* ---------- Referral name: ask "who can I thank?" for BNI and friend referrals ---------- */
  var REFERRAL_SOURCES = /^(BNI|A friend referred me)$/;
  document.querySelectorAll("select[data-referral-select]").forEach(function (sel) {
    var field = sel.form && sel.form.querySelector("[data-referral-field]");
    if (!field) return;
    var input = field.querySelector("input");
    function sync() {
      var show = REFERRAL_SOURCES.test(sel.value);
      field.hidden = !show;
      input.required = show;
      if (!show) input.value = "";
    }
    sel.addEventListener("change", function () {
      sync();
      if (!field.hidden) input.focus();
    });
    sync();
  });

  /* ---------- Forms ---------- */
  document.querySelectorAll("form[data-funnel-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var errorEl = form.querySelector(".form-error");
      var btn = form.querySelector("button[type=submit]");
      if (errorEl) errorEl.textContent = "";

      if (form.querySelector('[name="company_website"]').value) return; // honeypot: bot
      if (!form.checkValidity()) { form.reportValidity(); return; }

      var kind = form.getAttribute("data-funnel-form");
      var endpoint = kind === "lead" ? C.leadWebhook : C.applicationWebhook;
      var redirect = form.getAttribute("data-redirect");

      var data = new FormData(form);
      data.delete("company_website");
      Object.keys(attribution).forEach(function (k) { data.append(k, attribution[k]); });
      var tags = [kind === "lead" ? "lead: next chapter guide" : "lead: application", sourceTag(data.get("heard_from"))];
      var referrer = String(data.get("referred_by") || "").trim();
      if (referrer) tags.push("referral: " + referrer);
      data.append("tags", tags.join(","));
      data.append("page", location.pathname);

      var fn = data.get("first_name");
      if (fn) store("av_first_name", String(fn).trim().split(" ")[0]);

      if (!endpoint) { location.href = redirect; return; }

      btn.disabled = true;
      var original = btn.innerHTML;
      btn.textContent = "Sending…";

      // multipart/form-data is CORS-safelisted, so this reaches the webhook (incl. file uploads)
      fetch(endpoint, { method: "POST", mode: "no-cors", body: data })
        .then(function () { location.href = redirect; })
        .catch(function () {
          btn.disabled = false;
          btn.innerHTML = original;
          if (errorEl) errorEl.textContent = "Something went wrong — please try again, or email hello@audraverrier.com.";
        });
    });
  });

  /* ---------- Logo carousel: clone the set so the loop is seamless ---------- */
  document.querySelectorAll(".logo-track").forEach(function (track) {
    var lists = track.querySelectorAll(".logo-list");
    if (lists.length === 2 && !lists[1].children.length) {
      lists[1].innerHTML = lists[0].innerHTML;
      lists[1].querySelectorAll("img").forEach(function (img) { img.alt = ""; });
    }
  });

  /* ---------- Review carousel ---------- */
  document.querySelectorAll("[data-carousel]").forEach(function (box) {
    var track = box.querySelector(".reviews-track");
    var prev = box.querySelector("[data-carousel-prev]");
    var next = box.querySelector("[data-carousel-next]");
    if (!track || !prev || !next) return;
    function step() {
      var card = track.firstElementChild;
      return card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : track.clientWidth;
    }
    function update() {
      var max = track.scrollWidth - track.clientWidth - 2;
      if (max <= 0) { box.setAttribute("data-static", ""); } else { box.removeAttribute("data-static"); }
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max;
    }
    prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
    track.addEventListener("scroll", function () { window.requestAnimationFrame(update); }, { passive: true });
    window.addEventListener("resize", update);
    update();
  });

  /* ---------- Gentle reveal on scroll ---------- */
  var els = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("is-visible"); });
  }

  var yr = document.querySelector("[data-year]");
  if (yr) yr.textContent = new Date().getFullYear();
})();
