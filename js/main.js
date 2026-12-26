/* ==========================================================
   MARGALLA WEB WORKS — Devixo Solutions, Task 02
   Vanilla JavaScript only. No libraries.
   Features: 1 Responsive menu   2 Image slider    3 FAQ accordion
             4 Form validation   5 Scroll-to-top   6 Dark mode
             7 Animated counters 8 Typing animation (+ portfolio filter, reveal on scroll)
   ========================================================== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Small helpers ---------- */
  function $(selector, scope) {
    return (scope || document).querySelector(selector);
  }
  function $$(selector, scope) {
    return Array.prototype.slice.call((scope || document).querySelectorAll(selector));
  }

  /* ---------- 6. Dark mode (saved in localStorage, falls back to system setting) ---------- */
  var THEME_KEY = "mww-theme";
  function savedTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    var btn = $("#themeToggle");
    if (btn) {
      btn.textContent = theme === "dark" ? "Light mode" : "Dark mode";
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
      btn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    }
  }
  function initTheme() {
    var theme = savedTheme();
    if (!theme) {
      theme =
        window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    }
    applyTheme(theme);
    var btn = $("#themeToggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
        try {
          localStorage.setItem(THEME_KEY, next);
        } catch (e) {
          /* storage may be blocked */
        }
      });
    }
  }

  /* ---------- 1. Responsive navigation menu ---------- */
  function initMenu() {
    var toggle = $("#menuToggle");
    var menu = $("#navMenu");
    if (!toggle || !menu) return;
    function setOpen(open) {
      menu.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close" : "Menu";
    }
    toggle.addEventListener("click", function () {
      setOpen(!menu.classList.contains("open"));
    });
    $$("a", menu).forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) setOpen(false);
    });
  }

  /* ---------- 5. Scroll-to-top button ---------- */
  function initScrollTop() {
    var btn = $("#toTop");
    if (!btn) return;
    function update() {
      btn.classList.toggle("show", window.scrollY > 500);
    }
    window.addEventListener("scroll", update, { passive: true });
    update();
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- 8. Typing animation ---------- */
  function initTyping() {
    var el = $("#typed");
    if (!el) return;
    var words = (el.getAttribute("data-words") || "").split("|").filter(Boolean);
    if (!words.length) return;
    if (reduceMotion) {
      el.textContent = words[0];
      return;
    }
    var w = 0,
      c = 0,
      deleting = false;
    function tick() {
      var word = words[w];
      c += deleting ? -1 : 1;
      el.textContent = word.substring(0, c);
      var delay = deleting ? 45 : 95;
      if (!deleting && c === word.length) {
        deleting = true;
        delay = 1500;
      } else if (deleting && c === 0) {
        deleting = false;
        w = (w + 1) % words.length;
        delay = 400;
      }
      setTimeout(tick, delay);
    }
    tick();
  }

  /* ---------- 7. Animated counters (start when scrolled into view) ---------- */
  function initCounters() {
    var counters = $$("[data-count]");
    if (!counters.length) return;
    function format(el, value) {
      el.textContent = value + (el.getAttribute("data-suffix") || "");
    }
    function run(el) {
      var target = parseInt(el.getAttribute("data-count"), 10);
      if (reduceMotion) {
        format(el, target);
        return;
      }
      var duration = 1800,
        start = null;
      function step(ts) {
        if (start === null) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        format(el, Math.round(target * eased));
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window)) {
      counters.forEach(function (el) {
        run(el);
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            run(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );
    counters.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- 2. Image slider (buttons, dots, keyboard, swipe, autoplay) ---------- */
  function initSlider() {
    var slider = $("#slider");
    if (!slider) return;
    var track = $(".slides", slider);
    var slides = $$(".slide", slider);
    var dotsBox = $(".slider-dots", slider);
    var countBox = $("#sliderCount");
    var DELAY = 5000;
    var index = 0;
    var timer = null;
    var paused = false; // true while the visitor hovers over or focuses the slider

    var dots = slides.map(function (_, i) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "Go to slide " + (i + 1));
      dot.addEventListener("click", function () {
        go(i);
      });
      dotsBox.appendChild(dot);
      return dot;
    });

    // Show one slide and restart the countdown to the next one
    function go(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = "translateX(" + -100 * index + "%)";
      dots.forEach(function (d, n) {
        d.setAttribute("aria-current", n === index ? "true" : "false");
      });
      slides.forEach(function (s, n) {
        s.setAttribute("aria-hidden", n === index ? "false" : "true");
      });
      if (countBox) countBox.textContent = index + 1 + " / " + slides.length;
      schedule();
    }

    // Only one timer ever exists; it is cleared before a new one is set
    function schedule() {
      clearTimeout(timer);
      if (reduceMotion || paused || document.hidden) return;
      timer = setTimeout(function () {
        go(index + 1);
      }, DELAY);
    }
    // Pause while the mouse is over the slider or a keyboard user is focused inside it
    function updatePause() {
      paused = slider.matches(":hover") || slider.matches(":has(:focus-visible)");
      schedule();
    }

    $(".prev", slider).addEventListener("click", function () {
      go(index - 1);
    });
    $(".next", slider).addEventListener("click", function () {
      go(index + 1);
    });
    ["mouseenter", "mouseleave", "focusin", "focusout"].forEach(function (name) {
      slider.addEventListener(name, updatePause);
    });
    document.addEventListener("visibilitychange", schedule);

    slider.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") go(index - 1);
      if (e.key === "ArrowRight") go(index + 1);
    });

    // Swipe on touch screens
    var startX = null;
    slider.addEventListener(
      "touchstart",
      function (e) {
        startX = e.touches[0].clientX;
      },
      { passive: true },
    );
    slider.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var diff = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(diff) > 50) go(diff < 0 ? index + 1 : index - 1);
    });

    go(0);
  }

  /* ---------- 3. FAQ accordion (one panel open at a time) ---------- */
  function initAccordion() {
    var items = $$(".acc-item");
    if (!items.length) return;
    function close(item) {
      item.classList.remove("open");
      $(".acc-btn", item).setAttribute("aria-expanded", "false");
      $(".acc-panel", item).style.maxHeight = null;
    }
    function open(item) {
      item.classList.add("open");
      $(".acc-btn", item).setAttribute("aria-expanded", "true");
      var panel = $(".acc-panel", item);
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
    items.forEach(function (item) {
      $(".acc-btn", item).addEventListener("click", function () {
        var wasOpen = item.classList.contains("open");
        items.forEach(close);
        if (!wasOpen) open(item);
      });
    });
  }

  /* ---------- 4. Contact form validation ---------- */
  function initForm() {
    var form = $("#contactForm");
    if (!form) return;
    var rules = {
      name: function (v) {
        if (!v.trim()) return "Please enter your name.";
        if (v.trim().length < 2) return "Name must be at least 2 characters.";
        if (!/^[A-Za-z\u00C0-\u024F' .-]+$/.test(v.trim()))
          return "Name can only contain letters, spaces and . ' -";
        return "";
      },
      email: function (v) {
        if (!v.trim()) return "Please enter your email address.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()))
          return "Enter a valid email, for example name@example.com.";
        return "";
      },
      phone: function (v) {
        if (!v.trim()) return ""; /* optional field */
        if (!/^\+?[0-9\s-]{7,16}$/.test(v.trim()))
          return "Use 7–16 digits. Spaces, dashes and a leading + are allowed.";
        return "";
      },
      subject: function (v) {
        return v ? "" : "Please choose a subject.";
      },
      message: function (v) {
        if (!v.trim()) return "Please write a message.";
        if (v.trim().length < 10)
          return "Message must be at least 10 characters (" + v.trim().length + " so far).";
        if (v.length > 500) return "Message must be 500 characters or fewer.";
        return "";
      },
    };
    function check(input) {
      var field = input.closest(".field");
      var message = rules[input.name](input.value);
      field.classList.toggle("invalid", message !== "");
      field.classList.toggle("valid", message === "" && input.value.trim() !== "");
      input.setAttribute("aria-invalid", message ? "true" : "false");
      $(".error-msg", field).textContent = message;
      return message === "";
    }
    var inputs = $$("input, select, textarea", form).filter(function (el) {
      return rules[el.name];
    });
    inputs.forEach(function (input) {
      input.addEventListener("blur", function () {
        check(input);
      });
      input.addEventListener("input", function () {
        if (input.closest(".field").classList.contains("invalid")) check(input);
        if (input.name === "message") $("#charCount").textContent = input.value.length + " / 500";
      });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = $("#formStatus");
      status.classList.remove("show");
      var firstBad = null;
      inputs.forEach(function (input) {
        if (!check(input) && !firstBad) firstBad = input;
      });
      if (firstBad) {
        firstBad.focus();
        return;
      }
      /* This is a front-end demo: there is no server, so the message is not sent anywhere. */
      status.textContent =
        "Thank you, " +
        form.elements.name.value.trim().split(" ")[0] +
        "! Your message passed validation. (Demo form: nothing was sent.)";
      status.classList.add("show");
      form.reset();
      $$(".field", form).forEach(function (f) {
        f.classList.remove("valid", "invalid");
      });
      $("#charCount").textContent = "0 / 500";
    });
  }

  /* ---------- Portfolio filter ---------- */
  function initFilter() {
    var buttons = $$(".filter-btn");
    var projects = $$(".work[data-category]");
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var filter = btn.getAttribute("data-filter");
        buttons.forEach(function (b) {
          b.classList.toggle("active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        projects.forEach(function (p) {
          var show = filter === "all" || p.getAttribute("data-category") === filter;
          p.classList.toggle("hidden", !show);
        });
      });
    });
  }

  /* ---------- Reveal-on-scroll (progressive enhancement) ---------- */
  function initReveal() {
    var items = $$(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window) || reduceMotion) {
      items.forEach(function (el) {
        el.classList.add("visible");
      });
      return;
    }
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Footer year ---------- */
  function initYear() {
    var y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }

  /* ---------- Start everything ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    initMenu();
    initScrollTop();
    initTyping();
    initCounters();
    initSlider();
    initAccordion();
    initForm();
    initFilter();
    initReveal();
    initYear();
  });
})();
