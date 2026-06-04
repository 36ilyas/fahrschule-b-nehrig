/* =====================================================================
   Fahrschule B. Nehrig — Shared JS
   Mobile-Navigation, Header-Status, FAQ, DSGVO-Map-Opt-in, Formular,
   Scroll-Reveal. Keine externen Aufrufe, keine Tracker.
   ===================================================================== */
(function () {
  "use strict";

  /* ---- Mobile-Navigation -------------------------------------------- */
  var toggle = document.querySelector(".nav-toggle");
  var body = document.body;
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".mobile-menu a").forEach(function (a) {
      a.addEventListener("click", function () {
        body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---- Header: scrolled + on-hero ----------------------------------- */
  var header = document.querySelector(".site-header");
  var hero = document.querySelector(".hero");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 8);
    if (hero) {
      var threshold = hero.offsetHeight - 90;
      header.classList.toggle("on-hero", window.scrollY < threshold);
    }
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- DSGVO Map Opt-in --------------------------------------------- */
  var mapBtn = document.querySelector("[data-load-map]");
  if (mapBtn) {
    mapBtn.addEventListener("click", function () {
      var map = mapBtn.closest(".map");
      var src = mapBtn.getAttribute("data-load-map");
      var iframe = document.createElement("iframe");
      iframe.src = src;
      iframe.title = "Standort der Fahrschule B. Nehrig auf OpenStreetMap";
      iframe.loading = "lazy";
      iframe.setAttribute("referrerpolicy", "no-referrer");
      map.innerHTML = "";
      map.appendChild(iframe);
    });
  }

  /* ---- Kontaktformular (Demo / clientseitig) ------------------------ */
  var form = document.querySelector("#kontakt-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      form.style.display = "none";
      var ok = document.querySelector("#form-success");
      if (ok) ok.classList.add("show");
    });
  }

  /* ---- Scroll-Reveal ------------------------------------------------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---- Jahr im Footer ------------------------------------------------ */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
