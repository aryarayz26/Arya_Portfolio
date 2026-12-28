/* ==========================================================================
   PORTRAIT TRAVEL — Scroll-Linked Glide from Hero to About Me
   Keeps Arya's portrait in its exact mockup position on the Hero, then
   smoothly glides & scales the same image into the dedicated framed slot
   beside "About me" as the user scrolls down (desktop >= 900px).
   - Uses smooth RAF lerp (0.14) driven by scroll progress between #hello & #about
   - Gently reveals the sage backdrop frame in #about once the portrait lands
   - Clean subtle vertical parallax on mobile (< 900px) so nothing overlaps
   - Respects prefers-reduced-motion
   ========================================================================== */

(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hero = document.querySelector("#hello");
  const about = document.querySelector("#about");
  const mover = document.querySelector("[data-portrait-travel]");
  const homeSlot = document.querySelector("[data-portrait-home]");
  const targetSlot = document.querySelector("[data-portrait-target]");
  const targetFrame = document.querySelector("[data-about-frame]");
  if (!hero || !about || !mover || !homeSlot || !targetSlot) return;

  let curX = 0;
  let curY = 0;
  let curS = 1;
  let curR = 0;
  let rafId = null;

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function computeTargets() {
    const isDesktop = window.innerWidth >= 900;
    const vh = window.innerHeight || 800;

    if (!isDesktop) {
      // Mobile: keep image anchored cleanly in hero with gentle scroll float
      const hr = hero.getBoundingClientRect();
      const p = clamp01(-hr.top / Math.max(1, hr.height));
      return { x: 0, y: p * 28, s: 1 - p * 0.04, r: 0, landAlpha: 1 };
    }

    // Measure untransformed slot rects (homeSlot is the static parent .hero-portrait-col)
    const homeRect = homeSlot.getBoundingClientRect();
    const targetRect = targetSlot.getBoundingClientRect();
    const startScroll = 30;
    const endScroll = Math.max(240, about.offsetTop - vh * 0.14);
    const y = window.scrollY || 0;
    const raw = clamp01((y - startScroll) / Math.max(1, endScroll - startScroll));
    const p = easeInOutCubic(raw);

    // Target deltas align bottom-center of portrait to targetSlot bottom-center
    const baseW = mover.offsetWidth || homeRect.width;
    const scaleTarget = Math.min(1, Math.max(0.68, targetRect.width / Math.max(1, baseW)));
    const homeCenterX = homeRect.right - baseW / 2;
    const dx = targetRect.left + targetRect.width / 2 - homeCenterX;
    const dy = targetRect.bottom - homeRect.bottom;

    // Subtle arc tilt mid-flight for organic motion
    const tilt = Math.sin(raw * Math.PI) * -2.0;

    // Reveal the sage backdrop frame in #about as portrait arrives
    const landAlpha = clamp01((raw - 0.55) / 0.35);

    return {
      x: dx * p,
      y: dy * p,
      s: 1 + (scaleTarget - 1) * p,
      r: tilt,
      landAlpha
    };
  }

  function tick() {
    if (reduced) {
      mover.style.transform = "";
      if (targetFrame) targetFrame.style.opacity = "1";
      rafId = null;
      return;
    }

    const t = computeTargets();
    curX += (t.x - curX) * 0.14;
    curY += (t.y - curY) * 0.14;
    curS += (t.s - curS) * 0.14;
    curR += (t.r - curR) * 0.14;

    if (Math.abs(t.x - curX) < 0.15) curX = t.x;
    if (Math.abs(t.y - curY) < 0.15) curY = t.y;
    if (Math.abs(t.s - curS) < 0.001) curS = t.s;
    if (Math.abs(t.r - curR) < 0.02) curR = t.r;

    mover.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0) scale(${curS.toFixed(4)}) rotate(${curR.toFixed(2)}deg)`;
    if (targetFrame) {
      targetFrame.style.opacity = t.landAlpha.toFixed(3);
      targetFrame.style.transform = `translateY(${((1 - t.landAlpha) * 18).toFixed(1)}px)`;
    }

    const moving =
      Math.abs(t.x - curX) > 0.15 ||
      Math.abs(t.y - curY) > 0.15 ||
      Math.abs(t.s - curS) > 0.001 ||
      Math.abs(t.r - curR) > 0.02;

    if (moving) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null;
    }
  }

  function kick() {
    if (reduced) return;
    if (rafId === null) rafId = requestAnimationFrame(tick);
  }

  if (window.SmoothScroll) {
    window.SmoothScroll.onScroll(kick);
  } else {
    window.addEventListener("scroll", kick, { passive: true });
  }
  window.addEventListener("resize", kick, { passive: true });
  window.addEventListener("load", kick, { once: true });
  kick();
})();
