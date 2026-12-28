/* ==========================================================================
   CURSOR FX — Interactive Blueprint Grid Spotlight, Trailing Ring & Magnetics
   Replaces the removed hand-drawn squiggle with an architectural, techy
   cursor experience tailored to the cream/sage Enterprise AI aesthetic.
   - Soft radial grid-illumination lens following cursor (smooth 0.14 lerp)
   - Minimal dot + delayed ring cursor (morphs on links/buttons/cards)
   - Subtle magnetic pull on .btn elements
   - Gentle depth tilt on hero portrait
   - Automatically skipped on touch devices & prefers-reduced-motion
   ========================================================================== */

(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (reduced || !finePointer) return;

  // 1. Create custom trailing ring + crisp center dot
  const ring = document.createElement("div");
  ring.className = "cursor-ring";
  ring.setAttribute("aria-hidden", "true");

  const dot = document.createElement("div");
  dot.className = "cursor-dot";
  dot.setAttribute("aria-hidden", "true");

  document.body.appendChild(ring);
  document.body.appendChild(dot);
  document.documentElement.classList.add("has-cursor-fx");

  let mx = window.innerWidth * 0.5;
  let my = window.innerHeight * 0.4;
  let rx = mx;
  let ry = my;
  let active = false;
  let rafId = null;

  // Blueprint grid glow targets
  const glowAreas = Array.from(document.querySelectorAll("[data-cursor-grid]"));

  function updateGlowAreas() {
    for (const area of glowAreas) {
      const rect = area.getBoundingClientRect();
      const inside = my >= rect.top - 120 && my <= rect.bottom + 120;
      if (inside && active) {
        area.style.setProperty("--cx", `${(mx - rect.left).toFixed(1)}px`);
        area.style.setProperty("--cy", `${(my - rect.top).toFixed(1)}px`);
        area.style.setProperty("--c-alpha", "1");
      } else {
        area.style.setProperty("--c-alpha", "0");
      }
    }
  }

  function render() {
    // Smooth trailing interpolation for outer ring
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;

    dot.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
    updateGlowAreas();

    if (active && (Math.abs(mx - rx) > 0.15 || Math.abs(my - ry) > 0.15)) {
      rafId = requestAnimationFrame(render);
    } else {
      rafId = null;
    }
  }

  function kick() {
    if (rafId === null) rafId = requestAnimationFrame(render);
  }

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      if (!active) {
        active = true;
        rx = mx;
        ry = my;
        dot.classList.add("is-visible");
        ring.classList.add("is-visible");
      }
      kick();
    },
    { passive: true }
  );

  document.addEventListener("pointerleave", () => {
    active = false;
    dot.classList.remove("is-visible");
    ring.classList.remove("is-visible");
    glowAreas.forEach((a) => a.style.setProperty("--c-alpha", "0"));
  });

  // Ring morph on interactive elements
  const interactiveSelector = "a, button, .btn, .preview-card, .hero-portrait-frame";
  document.addEventListener(
    "pointerover",
    (e) => {
      const target = e.target.closest(interactiveSelector);
      if (!target) return;
      ring.classList.add("is-hover");
      if (target.classList.contains("btn")) {
        ring.classList.add("is-btn");
      }
    },
    { passive: true }
  );

  document.addEventListener(
    "pointerout",
    (e) => {
      const target = e.target.closest(interactiveSelector);
      if (!target) return;
      ring.classList.remove("is-hover", "is-btn");
    },
    { passive: true }
  );

  window.addEventListener("pointerdown", () => ring.classList.add("is-down"), { passive: true });
  window.addEventListener("pointerup", () => ring.classList.remove("is-down"), { passive: true });
  window.addEventListener("scroll", () => kick(), { passive: true });

  // 2. Subtle magnetic pull on buttons
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = btn.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      btn.style.transform = `translate(${(dx * 0.14).toFixed(1)}px, ${(dy * 0.18).toFixed(1)}px)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });

  // 3. Subtle depth tilt on hero portrait frame
  const portrait = document.querySelector(".hero-portrait-frame");
  const hero = document.querySelector("#hello");
  if (portrait && hero) {
    hero.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType !== "mouse") return;
        const r = hero.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        portrait.style.transform = `perspective(900px) rotateY(${(nx * 4.5).toFixed(2)}deg) rotateX(${(-ny * 3.5).toFixed(2)}deg)`;
      },
      { passive: true }
    );
    hero.addEventListener("pointerleave", () => {
      portrait.style.transform = "";
    });
  }
})();
