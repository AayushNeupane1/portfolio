/* =============================================================
   Aayush Neupane — Portfolio interactions
   Plain, dependency-light. Everything degrades without JS.
   ============================================================= */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.addEventListener("DOMContentLoaded", function () {
    setYear();
    initTheme();
    initMobileNav();
    initDiagram();
    initContactForm();
    initReveal();
  });

  /* ---------- Footer year ---------- */
  function setYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ---------- Theme toggle (persisted) ---------- */
  function initTheme() {
    var root = document.documentElement;
    var toggle = document.getElementById("themeToggle");
    var saved;
    try { saved = localStorage.getItem("theme"); } catch (e) { saved = null; }
    if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
    if (!toggle) return;
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("theme", next); } catch (e) {}
    });
  }

  /* ---------- Mobile navigation ---------- */
  function initMobileNav() {
    var btn = document.getElementById("navToggle");
    var links = document.getElementById("navLinks");
    if (!btn || !links) return;
    btn.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    links.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        links.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Interactive systems diagram ---------- */
  var DIAGRAM_CONTENT = {
    software: {
      tag: "node_a · software",
      title: "Software",
      body: "Applications, APIs, databases, and the architecture that holds them together. This is where most of my shipped work lives — full-stack platforms end to end.",
      href: "software.html",
      linkText: "Go to software work",
      pairs: ["software-data", "software-ai"]
    },
    data: {
      tag: "node_b · data",
      title: "Data",
      body: "The connective layer. Software produces and consumes data; AI depends on it being collected, transformed, analysed, and evaluated. In PriceJach it's scraped product data; in a web app it's the schema and the queries.",
      href: "software.html#pricejach",
      linkText: "See where data shows up",
      pairs: ["software-data", "data-ai"]
    },
    ai: {
      tag: "node_c · ai / agents",
      title: "AI / Agents",
      body: "Models, tool calling, retrieval, and agent workflows layered onto software — not a universal pipeline every system must pass through, but a capability added where it earns its place. Presented honestly, built vs. experimental.",
      href: "ai-ml.html",
      linkText: "Go to AI / ML work",
      pairs: ["data-ai", "software-ai"]
    }
  };

  function initDiagram() {
    var nodes = document.querySelectorAll(".node[data-node]");
    var panel = document.getElementById("diagram-panel");
    var lines = document.querySelectorAll(".link-line");
    if (!nodes.length || !panel) return;

    var defaultHTML = panel.innerHTML;

    function clearLines() {
      lines.forEach(function (l) { l.classList.remove("lit", "lit-data"); });
    }
    function litPairs(pairs, isData) {
      clearLines();
      pairs.forEach(function (p) {
        lines.forEach(function (l) {
          if (l.getAttribute("data-pair") === p) {
            l.classList.add("lit");
            if (isData) l.classList.add("lit-data");
          }
        });
      });
    }

    function select(key) {
      var c = DIAGRAM_CONTENT[key];
      if (!c) return;
      nodes.forEach(function (n) {
        n.setAttribute("aria-pressed", n.getAttribute("data-node") === key ? "true" : "false");
      });
      litPairs(c.pairs, key === "data");
      panel.innerHTML =
        '<p class="panel-tag">' + c.tag + '</p>' +
        '<p>' + c.body + '</p>' +
        '<a class="panel-link" href="' + c.href + '">' + c.linkText + ' <span aria-hidden="true">→</span></a>';
    }

    function reset() {
      nodes.forEach(function (n) { n.setAttribute("aria-pressed", "false"); });
      clearLines();
      panel.innerHTML = defaultHTML;
    }

    nodes.forEach(function (node) {
      var key = node.getAttribute("data-node");
      node.addEventListener("click", function () {
        if (node.getAttribute("aria-pressed") === "true") { reset(); }
        else { select(key); }
      });
      // Hover highlights connections (pointer only; selection is the accessible path)
      node.addEventListener("mouseenter", function () {
        if (document.querySelector('.node[aria-pressed="true"]')) return;
        litPairs(DIAGRAM_CONTENT[key].pairs, key === "data");
      });
      node.addEventListener("mouseleave", function () {
        if (document.querySelector('.node[aria-pressed="true"]')) return;
        clearLines();
      });
    });

    // Escape resets the selection
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.querySelector('.node[aria-pressed="true"]')) reset();
    });
  }

  /* ---------- Contact form (EmailJS — preserved config) ---------- */
  var EMAILJS_SERVICE_ID = "service_4pvvvw8";
  var EMAILJS_TEMPLATE_ID = "template_y6bbylt";
  var EMAILJS_PUBLIC_KEY = "oiy7RzXUjQTayvrM8";
  var CONTACT_RECEIVER_EMAIL = "aayush.neupane023@apexcollege.edu.np";

  function initContactForm() {
    var form = document.getElementById("contactForm");
    if (!form) return;
    if (typeof emailjs !== "undefined") {
      try { emailjs.init(EMAILJS_PUBLIC_KEY); } catch (e) {}
    }
    var status = document.getElementById("formStatus");
    var btn = form.querySelector('button[type="submit"]');

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      if (typeof emailjs === "undefined") {
        if (status) status.textContent = "Email service unavailable right now — please email directly.";
        return;
      }
      var original = btn.textContent;
      btn.disabled = true; btn.textContent = "Sending…";
      if (status) status.textContent = "";

      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
        email: form.to_email ? form.to_email.value : CONTACT_RECEIVER_EMAIL,
        to_email: form.to_email ? form.to_email.value : CONTACT_RECEIVER_EMAIL,
        from_name: form.from_name.value,
        reply_to: form.reply_to.value,
        subject: form.subject.value,
        message: form.message.value
      }).then(function () {
        btn.textContent = "Message sent ✓";
        if (status) status.textContent = "Thanks — I'll get back to you.";
        form.reset();
        setTimeout(function () { btn.disabled = false; btn.textContent = original; }, 2500);
      }, function (err) {
        btn.disabled = false; btn.textContent = original;
        if (status) status.textContent = "Couldn't send — please email aayush.neupane023@apexcollege.edu.np directly.";
        console.error("EmailJS error:", err);
      });
    });
  }

  /* ---------- Reveal on scroll (CSS handles reduced-motion) ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  }
})();
