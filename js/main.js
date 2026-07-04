/* =================================================================
   Cephalode — main.js
   Particle hero · scroll reveal · nav · mobile menu · contact form
   ================================================================= */
(function () {
  "use strict";

  /* ----------------------------------------------------------------
     1. NAV: scrolled state + mobile toggle + smooth scroll + close on click
     ---------------------------------------------------------------- */
  const nav = document.getElementById("nav");
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  let ticking = false;

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        nav.classList.toggle("scrolled", window.scrollY > 24);
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  navToggle.addEventListener("click", function () {
    const open = navLinks.classList.toggle("open");
    navToggle.classList.toggle("active", open);
    navToggle.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });

  // Close mobile menu when a link is clicked
  navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      if (navLinks.classList.contains("open")) {
        navLinks.classList.remove("open");
        navToggle.classList.remove("active");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
    });
  });

  // Close mobile menu on Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      navToggle.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
  });

  /* ----------------------------------------------------------------
     2. SCROLL REVEAL (Intersection Observer)
     ---------------------------------------------------------------- */
  const reveals = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    reveals.forEach(function (el) {
      io.observe(el);
    });
  } else {
    // Fallback: just show everything
    reveals.forEach(function (el) {
      el.classList.add("in");
    });
  }

  // Stagger reveal for grouped cards (services, projects, stack)
  function stagger(selector, baseDelay) {
    document.querySelectorAll(selector).forEach(function (group) {
      const cards = group.querySelectorAll(".reveal");
      cards.forEach(function (card, i) {
        card.style.transitionDelay = (i % 4) * baseDelay + "ms";
      });
    });
  }
  stagger(".services__grid", 90);
  stagger(".work__grid", 80);
  stagger(".stack__grid", 70);

  /* ----------------------------------------------------------------
     3. CONTACT FORM → mailto:
     ---------------------------------------------------------------- */
  const form = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const name = (form.name.value || "").trim();
      const email = (form.email.value || "").trim();
      const message = (form.message.value || "").trim();

      if (!name || !email || !message) {
        formNote.textContent = "Please fill in all fields before sending.";
        formNote.style.color = "#ff8a80";
        return;
      }

      const subject = encodeURIComponent("Project inquiry from " + name);
      const body = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\n\n" + message
      );
      window.location.href =
        "mailto:inquiries@cephalode.com?subject=" + subject + "&body=" + body;

      formNote.textContent = "Opening your email client… Thanks for reaching out!";
      formNote.style.color = "";
      form.reset();
    });
  }

  /* ----------------------------------------------------------------
     4. PARTICLE BACKGROUND (canvas)
     ---------------------------------------------------------------- */
  const canvas = document.getElementById("particles");
  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    let width, height, dpr;
    let particles = [];
    let mouse = { x: null, y: null, radius: 140 };
    let rafId;

    const isMobile = window.matchMedia("(max-width: 768px)").matches;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.offsetWidth;
      height = canvas.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
      initParticles();
    }

    function initParticles() {
      // Density scales with area, capped for performance
      const area = width * height;
      const count = Math.min(
        isMobile ? 36 : 70,
        Math.floor(area / (isMobile ? 26000 : 17000))
      );
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          r: Math.random() * 1.6 + 0.8,
        });
      }
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      const linkDist = isMobile ? 100 : 130;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Move
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around edges
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(45, 212, 191, 0.55)";
        ctx.fill();

        // Draw connections
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.35;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "rgba(0, 212, 255, " + alpha + ")";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Mouse interaction — gentle repulsion
        if (mouse.x !== null) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
          if (mdist < mouse.radius) {
            const force = (mouse.radius - mdist) / mouse.radius;
            p.x += (mdx / mdist) * force * 1.6;
            p.y += (mdy / mdist) * force * 1.6;
          }
        }
      }

      rafId = requestAnimationFrame(draw);
    }

    // Track mouse over hero only
    const hero = document.getElementById("hero");
    hero.addEventListener("mousemove", function (e) {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });
    hero.addEventListener("mouseleave", function () {
      mouse.x = null;
      mouse.y = null;
    });

    let resizeTimer;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        resize();
      }, 200);
    });

    // Pause when hero is off-screen (perf)
    if ("IntersectionObserver" in window) {
      const visIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            if (!rafId) draw();
          } else {
            if (rafId) {
              cancelAnimationFrame(rafId);
              rafId = null;
            }
          }
        });
      });
      visIO.observe(hero);
    }

    resize();
    draw();
  }

  /* ----------------------------------------------------------------
     5. Active nav link highlight on scroll
     ---------------------------------------------------------------- */
  const sections = document.querySelectorAll("section[id]");
  const navLinkEls = navLinks.querySelectorAll(".nav__link");

  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinkEls.forEach(function (link) {
              const match = link.getAttribute("href") === "#" + id;
              link.style.color = match ? "var(--text)" : "";
            });
          }
        });
      },
      { threshold: 0.4, rootMargin: "-20% 0px -40% 0px" }
    );
    sections.forEach(function (s) {
      spy.observe(s);
    });
  }
})();
