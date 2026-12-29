/* ==========================================================================
   MOTION PRIMITIVES — Exact Jiya Framer Motion Values in Vanilla JS
   - Signature easing: cubic-bezier(0.22, 1, 0.36, 1)
   - letterDrop (G): y 135% + rotate 6deg -> 0, 1.1s, step 0.045s (default)
   - fadeUp (U): opacity 0 + y 36 -> 1 + 0, 1.0s, once, amount 0.2
   - slideX: opacity 0 + x ±24 -> 1 + 0, 1.0s
   - portraitReveal: clip-path inset(100% 0 0 0) -> 0 + scale 1.08 -> 1, 1.4s
   ========================================================================== */

(function () {
  const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function splitLetterDrop(el, opts = {}) {
    if (!el) return [];
    if (el.dataset.ldInit) {
      return Array.from(el.querySelectorAll(".ld-char"));
    }
    el.dataset.ldInit = "1";
    const text = el.textContent.replace(/\s+/g, " ").trim();
    el.setAttribute("aria-label", text);
    el.textContent = "";

    const wrapper = document.createElement("span");
    wrapper.className = "ld-line";
    wrapper.setAttribute("aria-hidden", "true");

    const chars = [];
    // Group letters inside word spans so lines wrap cleanly on narrow screens
    const words = text.split(" ");
    words.forEach((word, wi) => {
      const wordSpan = document.createElement("span");
      wordSpan.className = "ld-word";
      for (const ch of word) {
        const span = document.createElement("span");
        span.className = "ld-char";
        span.textContent = ch;
        if (reduced) {
          span.style.transform = "none";
        }
        wordSpan.appendChild(span);
        chars.push(span);
      }
      wrapper.appendChild(wordSpan);
      if (wi < words.length - 1) {
        const space = document.createElement("span");
        space.className = "ld-char ld-space";
        space.textContent = "\u00A0";
        if (reduced) space.style.transform = "none";
        wrapper.appendChild(space);
      }
    });
    el.appendChild(wrapper);
    return chars;
  }

  function playLetterDrop(el, opts = {}) {
    const chars = splitLetterDrop(el, opts);
    if (reduced || !chars.length) return;
    const step = (opts.step ?? 0.045) * 1000;
    const baseDelay = (opts.delay ?? 0) * 1000;
    const duration = (opts.duration ?? 1.1) * 1000;

    chars.forEach((span, i) => {
      span.animate(
        [
          { transform: "translateY(135%) rotate(6deg)" },
          { transform: "translateY(0%) rotate(0deg)" }
        ],
        {
          duration,
          delay: baseDelay + i * step,
          easing: EASE,
          fill: "forwards"
        }
      );
    });
  }

  function playFadeUp(el, opts = {}) {
    if (!el) return;
    if (reduced) {
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }
    const delay = (opts.delay ?? 0) * 1000;
    const duration = (opts.duration ?? 1.0) * 1000;
    const distance = opts.y ?? 36;
    el.animate(
      [
        { opacity: 0, transform: `translateY(${distance}px)` },
        { opacity: 1, transform: "translateY(0px)" }
      ],
      { duration, delay, easing: EASE, fill: "forwards" }
    );
  }

  function playSlideX(el, opts = {}) {
    if (!el) return;
    if (reduced) {
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }
    const fromX = opts.x ?? -24;
    const delay = (opts.delay ?? 0) * 1000;
    const duration = (opts.duration ?? 1.0) * 1000;
    el.animate(
      [
        { opacity: 0, transform: `translateX(${fromX}px)` },
        { opacity: 1, transform: "translateX(0px)" }
      ],
      { duration, delay, easing: EASE, fill: "forwards" }
    );
  }

  function playPortraitReveal(maskEl, imgEl, opts = {}) {
    if (!maskEl || !imgEl) return;
    if (reduced) {
      maskEl.style.clipPath = "inset(0% 0% 0% 0%)";
      imgEl.style.transform = "scale(1)";
      return;
    }
    const delay = (opts.delay ?? 0.25) * 1000;
    const duration = (opts.duration ?? 1.4) * 1000;
    maskEl.animate(
      [
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)" }
      ],
      { duration, delay, easing: EASE, fill: "forwards" }
    );
    imgEl.animate(
      [
        { transform: "scale(1.08)" },
        { transform: "scale(1)" }
      ],
      { duration, delay, easing: EASE, fill: "forwards" }
    );
  }

  function observeOnce(el, callback, threshold = 0.2) {
    if (!el) return;
    if (reduced || !("IntersectionObserver" in window)) {
      callback(el);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            io.unobserve(entry.target);
            callback(entry.target);
          }
        });
      },
      { threshold }
    );
    io.observe(el);
  }

  function autoBind() {
    document.querySelectorAll("[data-fade-up]").forEach((el) => {
      observeOnce(el, () => {
        playFadeUp(el, {
          delay: parseFloat(el.dataset.delay || "0"),
          duration: parseFloat(el.dataset.duration || "1"),
          y: parseFloat(el.dataset.y || "36")
        });
      });
    });

    document.querySelectorAll("[data-letter-drop]").forEach((el) => {
      splitLetterDrop(el);
      if (el.dataset.immediate !== "true") {
        observeOnce(el, () => {
          playLetterDrop(el, {
            step: parseFloat(el.dataset.step || "0.045"),
            delay: parseFloat(el.dataset.delay || "0"),
            duration: parseFloat(el.dataset.duration || "1.1")
          });
        });
      }
    });
  }

  window.Motion = {
    EASE,
    reduced,
    splitLetterDrop,
    playLetterDrop,
    playFadeUp,
    playSlideX,
    playPortraitReveal,
    observeOnce,
    autoBind
  };
})();
