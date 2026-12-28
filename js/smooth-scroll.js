/* ==========================================================================
   SMOOTH SCROLL — Exact Lenis 1.3 Physics (Dependency-Free Local Engine)
   Config mirrored from reference site:
   - duration: 1.15s
   - easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t))
   - anchor offset: -10px
   - disabled under prefers-reduced-motion: reduce
   ========================================================================== */

(function () {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const easeOutExpo = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

  const state = {
    current: window.scrollY || 0,
    target: window.scrollY || 0,
    animating: false,
    startTime: 0,
    startY: 0,
    durationMs: 1150,
    listeners: new Set(),
    lastScrollTop: window.scrollY || 0
  };

  function maxScroll() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  function clamp(v) {
    return Math.max(0, Math.min(maxScroll(), v));
  }

  function notify() {
    const y = window.scrollY || 0;
    const dir = y > state.lastScrollTop ? 1 : y < state.lastScrollTop ? -1 : 0;
    state.lastScrollTop = y;
    state.listeners.forEach((cb) => cb(y, dir));
  }

  function scrollTo(target, opts = {}) {
    let destY = 0;
    const offset = opts.offset ?? -10;
    if (typeof target === "number") {
      destY = target;
    } else if (target instanceof Element) {
      destY = target.getBoundingClientRect().top + window.scrollY + offset;
    } else if (typeof target === "string") {
      if (target === "#top" || target === "#") {
        destY = 0;
      } else {
        const el = document.querySelector(target);
        if (!el) return;
        destY = el.getBoundingClientRect().top + window.scrollY + offset;
      }
    }
    destY = clamp(destY);

    if (prefersReduced || opts.immediate) {
      window.scrollTo(0, destY);
      state.current = destY;
      state.target = destY;
      notify();
      return;
    }

    state.startY = window.scrollY;
    state.target = destY;
    state.startTime = performance.now();
    state.durationMs = (opts.duration ?? 1.15) * 1000;
    if (!state.animating) {
      state.animating = true;
      requestAnimationFrame(step);
    }
  }

  function step(now) {
    const elapsed = now - state.startTime;
    const t = Math.min(1, elapsed / state.durationMs);
    const eased = easeOutExpo(t);
    const nextY = state.startY + (state.target - state.startY) * eased;
    window.scrollTo(0, nextY);
    state.current = nextY;
    notify();

    if (t < 1 && state.animating) {
      requestAnimationFrame(step);
    } else {
      state.animating = false;
      state.current = window.scrollY;
    }
  }

  /* Smooth wheel interpolation mirroring Lenis smoothWheel */
  let wheelTarget = window.scrollY || 0;
  let wheelRaf = null;

  function wheelLoop() {
    const current = window.scrollY || 0;
    const diff = wheelTarget - current;
    if (Math.abs(diff) < 0.6) {
      window.scrollTo(0, wheelTarget);
      wheelRaf = null;
      notify();
      return;
    }
    const next = current + diff * 0.11;
    window.scrollTo(0, next);
    notify();
    wheelRaf = requestAnimationFrame(wheelLoop);
  }

  if (!prefersReduced) {
    window.addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey || e.metaKey || e.defaultPrevented) return;
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        e.preventDefault();
        state.animating = false;
        if (wheelRaf === null) {
          wheelTarget = window.scrollY || 0;
        }
        wheelTarget = clamp(wheelTarget + e.deltaY * 0.95);
        if (wheelRaf === null) {
          wheelRaf = requestAnimationFrame(wheelLoop);
        }
      },
      { passive: false }
    );
  }

  window.addEventListener(
    "scroll",
    () => {
      if (wheelRaf === null && !state.animating) {
        wheelTarget = window.scrollY || 0;
      }
      notify();
    },
    { passive: true }
  );

  /* Intercept in-page anchor links like Lenis */
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#case-study/")) return;
    if (href === "#top" || href === "#") {
      e.preventDefault();
      const reader = document.getElementById("case-study-view");
      if (reader && !reader.hidden && window.CaseReader) {
        history.pushState(null, "", "#top");
        window.CaseReader.handleRoute();
      }
      scrollTo(0);
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      e.preventDefault();
      const reader = document.getElementById("case-study-view");
      if (reader && !reader.hidden && window.CaseReader) {
        history.pushState(null, "", href);
        window.CaseReader.handleRoute();
        return;
      }
      scrollTo(el, { offset: -10 });
      if (history.replaceState) {
        history.replaceState(null, "", href);
      }
    }
  });

  function resetScroll() {
    if (wheelRaf !== null) {
      cancelAnimationFrame(wheelRaf);
      wheelRaf = null;
    }
    state.animating = false;
    wheelTarget = 0;
    state.current = 0;
    state.target = 0;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    notify();
  }

  window.SmoothScroll = {
    scrollTo,
    resetScroll,
    onScroll(cb) {
      state.listeners.add(cb);
      return () => state.listeners.delete(cb);
    },
    prefersReduced
  };
})();
