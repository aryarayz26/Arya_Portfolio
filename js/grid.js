/* ==========================================================================
   DYNAMIC BACKGROUND GRID — Proximity Tint & Top-to-Bottom Sweep
   Exact behavior reverse-engineered from reference site:
   - Proximity tint: --line alpha ramps 0.025 -> 0.085 near viewport center
   - Sweep (data-grid="sweep"): clip-path inset(0 0 (height - d)px 0)
   ========================================================================== */

(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sections = Array.from(document.querySelectorAll("[data-grid]"));
  if (!sections.length) return;

  function update() {
    const vh = window.innerHeight || 800;
    const center = vh * 0.5;

    for (const el of sections) {
      const rect = el.getBoundingClientRect();
      const dist = Math.abs(rect.top + Math.min(rect.height, vh) * 0.5 - center);
      const proximity = Math.pow(Math.max(0, 1 - dist / (0.65 * vh)), 1.6);
      const alpha = (0.026 + proximity * 0.052).toFixed(4);
      el.style.setProperty("--line", `rgba(38, 48, 42, ${alpha})`);

      if (el.dataset.grid === "sweep" && !reduced) {
        const d = Math.min(rect.height, Math.max(0, 0.9 * vh - rect.top));
        const bottomInset = Math.max(0, rect.height - d);
        el.style.setProperty("--sweep-bottom", `${bottomInset.toFixed(1)}px`);
      }
    }
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      update();
      ticking = false;
    });
  }

  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
})();
