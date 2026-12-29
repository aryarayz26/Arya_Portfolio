/* ==========================================================================
   NAVIGATION — Hide on Scroll Down, Show on Scroll Up, Frosted Solid State
   Exact thresholds mirrored from reference site:
   - Frosted (.is-solid) after scrollY > 24
   - Hides when scrolling down past 140px (unless mobile sheet is open)
   ========================================================================== */

(function () {
  const nav = document.querySelector("[data-nav]");
  const burger = document.querySelector("[data-nav-burger]");
  const sheet = document.querySelector("[data-nav-sheet]");
  if (!nav) return;

  let menuOpen = false;
  let lastY = window.scrollY || 0;

  function setMenu(open) {
    menuOpen = open;
    if (burger) burger.setAttribute("aria-expanded", String(open));
    if (sheet) sheet.classList.toggle("is-open", open);
    if (open) nav.classList.remove("is-hidden");
  }

  if (burger && sheet) {
    burger.addEventListener("click", () => setMenu(!menuOpen));
    sheet.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setMenu(false));
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuOpen) setMenu(false);
    });
  }

  function onScroll() {
    const y = window.scrollY || 0;
    nav.classList.toggle("is-solid", y > 24);

    if (!menuOpen) {
      if (y > 140 && y > lastY + 2) {
        nav.classList.add("is-hidden");
      } else if (y < lastY - 2 || y <= 140) {
        nav.classList.remove("is-hidden");
      }
    }
    lastY = y;
  }

  if (window.SmoothScroll) {
    window.SmoothScroll.onScroll(onScroll);
  } else {
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  onScroll();

  // Active section indicator via IntersectionObserver
  const navLinks = Array.from(nav.querySelectorAll('.nav-link[href^="#"]'));
  const sectionMap = navLinks
    .map((link) => {
      const id = link.getAttribute("href").slice(1);
      const sec = document.getElementById(id);
      return sec ? { link, sec } : null;
    })
    .filter(Boolean);

  if (sectionMap.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((l) => l.classList.remove("is-active"));
          const match = sectionMap.find((m) => m.sec === entry.target);
          if (match) match.link.classList.add("is-active");
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sectionMap.forEach((m) => io.observe(m.sec));
  }
})();
