(function () {
  "use strict";

  const typedEl = document.getElementById("typed-text");
  const phrases = [
    "estudiante de desarrollo de software",
    "aprendiendo Python y Java",
    "construyendo proyectos en GitHub",
    "enfocado en lógica y buenas prácticas",
  ];

  function typeWriter() {
    if (!typedEl) return;
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function tick() {
      const phrase = phrases[phraseIndex];
      if (!deleting) {
        typedEl.textContent = phrase.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === phrase.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
      } else {
        typedEl.textContent = phrase.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
      }
      setTimeout(tick, deleting ? 40 : 80);
    }

    tick();
  }

  function initNav() {
    const header = document.getElementById("header");
    const toggle = document.querySelector(".header-toggle");
    const links = document.querySelectorAll("#navmenu a[href^='#']");

    function closeNav() {
      document.body.classList.remove("nav-open");
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    }

    if (toggle) {
      toggle.addEventListener("click", function () {
        const open = document.body.classList.toggle("nav-open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }

    document.addEventListener("click", function (e) {
      if (!header || !toggle) return;
      if (
        document.body.classList.contains("nav-open") &&
        !header.contains(e.target) &&
        !toggle.contains(e.target)
      ) {
        closeNav();
      }
    });

    links.forEach(function (link) {
      link.addEventListener("click", function () {
        if (window.innerWidth < 1280) closeNav();
        links.forEach(function (l) {
          l.classList.remove("active");
        });
        link.classList.add("active");
      });
    });
  }

  function initScrollSpy() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll("#navmenu a[href^='#']");

    function onScroll() {
      let current = "";
      const scrollY = window.scrollY + 120;

      sections.forEach(function (section) {
        const top = section.offsetTop;
        const h = section.offsetHeight;
        if (scrollY >= top && scrollY < top + h) {
          current = section.getAttribute("id");
        }
      });

      navLinks.forEach(function (link) {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
          link.classList.add("active");
        }
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function initCounters() {
    const nums = document.querySelectorAll(".stat-number[data-target]");
    let started = false;

    function run() {
      if (started) return;
      const first = nums[0];
      if (!first) return;
      const rect = first.getBoundingClientRect();
      if (rect.top > window.innerHeight) return;
      started = true;

      nums.forEach(function (el) {
        const target = parseInt(el.getAttribute("data-target"), 10);
        const dur = 1200;
        const start = performance.now();

        function step(now) {
          const t = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = Math.round(target * eased);
          if (t < 1) requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
      });
    }

    window.addEventListener("scroll", run, { passive: true });
    run();
  }

  function initScrollTop() {
    const btn = document.getElementById("scroll-top");
    if (!btn) return;

    function toggle() {
      if (window.scrollY > 400) {
        btn.classList.remove("opacity-0", "invisible", "pointer-events-none");
        btn.classList.add("opacity-100", "visible");
      } else {
        btn.classList.add("opacity-0", "invisible", "pointer-events-none");
        btn.classList.remove("opacity-100", "visible");
      }
    }

    btn.addEventListener("click", function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", toggle, { passive: true });
    toggle();
  }

  function initYear() {
    const y = document.getElementById("year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  function initSkillBars() {
    const bars = document.querySelectorAll(".skill-bar[data-progress]");
    let done = false;

    function animate() {
      if (done) return;
      const section = document.getElementById("skills");
      if (!section) return;
      const rect = section.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.75) return;
      done = true;
      bars.forEach(function (bar) {
        const p = bar.getAttribute("data-progress");
        bar.style.width = (p || "0") + "%";
      });
    }

    window.addEventListener("scroll", animate, { passive: true });
    animate();
  }

  document.addEventListener("DOMContentLoaded", function () {
    typeWriter();
    initNav();
    initScrollSpy();
    initCounters();
    initScrollTop();
    initYear();
    initSkillBars();
  });
})();
