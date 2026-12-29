/* ==========================================================================
   ABOUT WORD-BY-WORD SCROLL REVEAL + SPRING DOT
   Exact Jiya formula:
   - Splits paragraph into word spans
   - Scroll range: start at top 0.85vh, end at bottom 0.55vh
   - Word i of n maps progress [i / n, min(1, (i + 3) / n)] -> opacity [0.16, 1]
   - Spring dot scales 0 -> 1 with spring bounce when #about enters view
   ========================================================================== */

(function () {
  const textEl = document.querySelector("[data-word-reveal]");
  const dotEl = document.querySelector("[data-about-dot]");
  const aboutEl = document.querySelector("#about");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let words = [];

  if (textEl) {
    const raw = textEl.textContent.replace(/\s+/g, " ").trim();
    textEl.textContent = "";
    const parts = raw.split(" ");
    parts.forEach((word, i) => {
      const span = document.createElement("span");
      span.className = "wr-word";
      span.textContent = word;
      if (reduced) {
        span.style.opacity = "1";
      }
      textEl.appendChild(span);
      if (i < parts.length - 1) {
        textEl.appendChild(document.createTextNode(" "));
      }
      words.push(span);
    });
  }

  function updateWords() {
    if (reduced || !textEl || !words.length) return;
    const rect = textEl.getBoundingClientRect();
    const vh = window.innerHeight || 800;

    // Progress: 0 when top hits 0.88vh, 1 when bottom hits 0.55vh
    const start = vh * 0.88;
    const end = vh * 0.55;
    const travel = start - end + rect.height;
    const progress = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, travel)));

    const n = words.length;
    for (let i = 0; i < n; i++) {
      const wStart = i / n;
      const wEnd = Math.min(1, (i + 3) / n);
      const local = Math.max(0, Math.min(1, (progress - wStart) / Math.max(0.001, wEnd - wStart)));
      const opacity = 0.16 + local * 0.84;
      words[i].style.opacity = opacity.toFixed(3);
    }
  }

  if (dotEl && aboutEl && window.Motion) {
    window.Motion.observeOnce(
      aboutEl,
      () => {
        if (reduced) {
          dotEl.style.transform = "scale(1)";
          return;
        }
        dotEl.animate(
          [
            { transform: "scale(0)" },
            { transform: "scale(1.18)", offset: 0.55 },
            { transform: "scale(0.94)", offset: 0.78 },
            { transform: "scale(1)" }
          ],
          {
            duration: 900,
            delay: 400,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "forwards"
          }
        );
      },
      0.25
    );
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      updateWords();
      ticking = false;
    });
  }

  if (window.SmoothScroll) {
    window.SmoothScroll.onScroll(onScroll);
  } else {
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  window.addEventListener("resize", onScroll, { passive: true });
  updateWords();
})();
