/* ==========================================================================
   APP ORCHESTRATOR — Hydrates Hero, Spec Sheet, Logos, Marquee Band,
   Selected Works (with Particle Dispersion), Contact & Footer from js/data.js
   ========================================================================== */

(function () {
  const data = window.PORTFOLIO_DATA;
  const Motion = window.Motion;
  if (!data || !Motion) return;

  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  // Crisp monochrome SVG wordmarks/emblems for top 5 enterprise accounts
  function renderAccountLogo(account) {
    switch (account.id) {
      case "jpmc":
        return `<svg viewBox="0 0 180 28" role="img" aria-label="JPMorgan Chase"><text x="90" y="20" text-anchor="middle" font-family="Georgia, serif" font-size="16" font-weight="700" letter-spacing="0.4">JPMorgan Chase</text></svg>`;
      case "wellsfargo":
        return `<svg viewBox="0 0 160 28" role="img" aria-label="Wells Fargo"><text x="80" y="20" text-anchor="middle" font-family="Georgia, serif" font-size="15.5" font-weight="700" letter-spacing="1.4">WELLS FARGO</text></svg>`;
      case "visa":
        return `<svg viewBox="0 0 90 28" role="img" aria-label="Visa"><text x="45" y="22" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="22" font-weight="800" font-style="italic" letter-spacing="1.6">VISA</text></svg>`;
      case "united":
        return `<svg viewBox="0 0 130 28" role="img" aria-label="United"><circle cx="18" cy="14" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9 14h18M18 5c-4 3-4 15 0 18M18 5c4 3 4 15 0 18" fill="none" stroke="currentColor" stroke-width="1.1"/><text x="36" y="20" font-family="Plus Jakarta Sans, sans-serif" font-size="16" font-weight="700" letter-spacing="1.8">UNITED</text></svg>`;
      case "mitsubishi":
        return `<svg viewBox="0 0 156 28" role="img" aria-label="Mitsubishi"><polygon points="18,4 23,13 13,13"/><polygon points="12,15 17,24 7,24"/><polygon points="24,15 29,24 19,24"/><text x="38" y="20" font-family="Plus Jakarta Sans, sans-serif" font-size="14" font-weight="700" letter-spacing="1.6">MITSUBISHI</text></svg>`;
      default:
        return esc(account.name);
    }
  }

  function renderSpecSheet() {
    const dl = document.getElementById("spec-dl");
    if (dl) {
      dl.innerHTML = data.specSheet
        .map(
          (row, i) => `
          <div data-fade-up data-delay="${(i * 0.06).toFixed(2)}" data-y="18">
            <dt>${esc(row.label)}</dt>
            <dd>${esc(row.value)}</dd>
          </div>
        `
        )
        .join("");
    }

    const exp = document.getElementById("spec-exp-list");
    if (exp) {
      exp.innerHTML = data.experience
        .map(
          (item) => `
          <li>
            <span class="exp-period">${esc(item.period)}${item.isCurrent ? `<br><span class="exp-now-tag">Latest</span>` : ""}</span>
            <span>
              <span class="exp-role-name">${esc(item.role)}</span>
              <span class="exp-sub">${esc(item.org)}</span>
              <span class="exp-sub">${esc(item.note)}</span>
            </span>
          </li>
        `
        )
        .join("");
    }

    const skills = document.getElementById("spec-skills-list");
    if (skills) {
      skills.innerHTML = data.skills
        .map(
          (s, i) => `
          <li>
            <span class="skill-text">${esc(s)}</span>
            <span class="skill-idx">${String(i + 1).padStart(2, "0")}</span>
          </li>
        `
        )
        .join("");
    }

    const tools = document.getElementById("spec-tools-grid");
    if (tools) {
      tools.innerHTML = data.tools
        .map(
          (t) => `
          <div class="tool-tile">
            <span class="tool-glyph">${esc(t.abbr)}</span>
            <span class="tool-name">${esc(t.name)}</span>
          </div>
        `
        )
        .join("");
    }

    const logos = document.getElementById("spec-client-logos");
    if (logos) {
      logos.innerHTML = data.topAccounts
        .map((acc) => `<div class="client-logo-tile" title="${esc(acc.name)}">${renderAccountLogo(acc)}</div>`)
        .join("");
    }
  }

  function renderMarqueeBand() {
    const track = document.getElementById("marquee-band-track");
    if (!track) return;
    // Duplicate sequence cleanly for seamless -50% CSS loop
    const items = data.marqueeInterests;
    const oneSet = items
      .map(
        (label, i) =>
          `<span class="marquee-band-item ${i % 2 === 1 ? "is-muted" : ""}">${esc(label)} <i aria-hidden="true"></i></span>`
      )
      .join("");
    track.innerHTML = oneSet + oneSet + oneSet + oneSet;
  }

  function renderSelectedWorks() {
    const titleTrack = document.getElementById("works-marquee-track");
    if (titleTrack) {
      const piece = `<span>Selected works.</span>`;
      titleTrack.innerHTML = piece.repeat(16);
    }

    const grid = document.getElementById("works-grid");
    if (!grid) return;
    grid.innerHTML = data.caseStudies
      .map(
        (cs, i) => `
        <li data-fade-up data-delay="${(i * 0.08).toFixed(2)}" data-y="48">
          <a class="work-card" href="#case-study/${esc(cs.slug)}">
            <div class="work-num-mask"><span class="work-num">${esc(cs.index)}</span></div>
            <div class="work-media">
              <img src="${esc(cs.image)}" alt="${esc(cs.shortTitle)} monochrome dithered illustration" width="420" height="420" loading="lazy">
              <canvas class="work-particles" aria-hidden="true"></canvas>
            </div>
            <h3 class="work-title">${esc(cs.shortTitle)}.</h3>
            <table class="work-specs">
              <tbody>
                <tr><td>Role</td><td>${esc(cs.role)}</td></tr>
                <tr><td>Duration</td><td>${esc(cs.duration)}</td></tr>
                <tr><td>Output</td><td>${esc(cs.output)}</td></tr>
              </tbody>
            </table>
          </a>
        </li>
      `
      )
      .join("");

    if (window.WorkParticles) {
      window.WorkParticles.initAll(grid);
    }
  }

  function renderAchievements() {
    const achGrid = document.getElementById("achievements-grid");
    if (achGrid && data.achievements) {
      achGrid.innerHTML = data.achievements
        .map(
          (a, i) => `
          <article class="ach-card ${i === 0 ? "is-featured" : ""}" data-fade-up data-delay="${(i * 0.08).toFixed(2)}" data-y="32">
            <div class="ach-card-top">
              <span class="ach-tag">${esc(a.tag)}</span>
              <span class="ach-idx">${esc(a.index)}.</span>
            </div>
            <h3 class="ach-title">${esc(a.title)}</h3>
            <p class="ach-org">${esc(a.org)}</p>
            <p class="ach-summary">${esc(a.summary)}</p>
            <div class="ach-pills">
              ${a.highlights.map((h) => `<span>${esc(h)}</span>`).join("")}
            </div>
            <a class="ach-link" href="${esc(a.link)}" target="_blank" rel="noopener">${esc(a.linkLabel)}</a>
          </article>
        `
        )
        .join("");
    }

    const badgeGrid = document.getElementById("credly-badges-grid");
    if (badgeGrid && data.credlyBadges) {
      badgeGrid.innerHTML = data.credlyBadges
        .map(
          (b, i) => `
          <a class="badge-tile" href="${esc(b.href)}" target="_blank" rel="noopener" title="${esc(b.title)} | ${esc(b.issuer)} (${esc(b.issued)})" data-fade-up data-delay="${Math.min(0.4, i * 0.03).toFixed(2)}" data-y="20">
            <div class="badge-img-wrap">
              <img src="${esc(b.img)}" alt="${esc(b.title)} Credly badge" width="110" height="110" loading="lazy">
            </div>
            <strong class="badge-name">${esc(b.title)}</strong>
            <span class="badge-meta">${esc(b.issuer)} · ${esc(b.issued)}</span>
          </a>
        `
        )
        .join("");
    }
  }

  function renderBlogs() {
    const blogGrid = document.getElementById("blogs-grid");
    if (!blogGrid || !data.blogs) return;
    blogGrid.innerHTML = data.blogs
      .map(
        (b, i) => `
        <a class="blog-card" href="${esc(b.url)}" target="_blank" rel="noopener" data-fade-up data-delay="${(i * 0.08).toFixed(2)}" data-y="28">
          <div class="blog-meta">
            <span class="ach-tag">${esc(b.platform)}</span>
            <span class="blog-topic">${esc(b.tag)}</span>
          </div>
          <h3 class="blog-title">${esc(b.title)}</h3>
          <p class="blog-summary">${esc(b.summary)}</p>
          <span class="ach-link">${esc(b.cta)}</span>
        </a>
      `
      )
      .join("");
  }

  function renderContactAndFooter() {
    const p = data.profile;
    const contactActions = document.getElementById("contact-actions");
    if (contactActions) {
      contactActions.innerHTML = `
        <a class="btn btn-solid" href="mailto:${esc(p.email)}">${esc(p.email)} <span class="btn-arrow" aria-hidden="true">→</span></a>
        <button type="button" class="btn btn-ghost" id="copy-email-btn">Copy Email</button>
        <a class="btn btn-ghost" href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>
        <a class="btn btn-ghost" href="${esc(p.credly)}" target="_blank" rel="noopener">Credly ↗</a>
      `;
      const copyBtn = document.getElementById("copy-email-btn");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          navigator.clipboard?.writeText(p.email).then(() => {
            const orig = copyBtn.textContent;
            copyBtn.textContent = "Copied ✓";
            setTimeout(() => (copyBtn.textContent = orig), 1800);
          });
        });
      }
    }

    const fc = document.getElementById("footer-contact");
    if (fc) {
      fc.innerHTML = `
        <a class="footer-link" href="mailto:${esc(p.email)}">${esc(p.email)}</a>
        <a class="footer-link" href="${esc(p.linkedin)}" target="_blank" rel="noopener">linkedin.com/in/arya-sobha ↗</a>
        <a class="footer-link" href="${esc(p.credly)}" target="_blank" rel="noopener">Credly CSPO Badge ↗</a>
        <p class="footer-copy-text" style="margin-top:8px;">${esc(p.location)}</p>
      `;
    }

    const fw = document.getElementById("footer-works");
    if (fw) {
      fw.innerHTML = data.caseStudies
        .map((cs) => `<a class="footer-link" href="#case-study/${esc(cs.slug)}">${esc(cs.index)} ${esc(cs.shortTitle)}.</a>`)
        .join("");
    }

    const cur = document.getElementById("footer-currently");
    if (cur) cur.textContent = p.currently;

    const copy = document.getElementById("footer-copy");
    if (copy) copy.textContent = `© ${new Date().getFullYear()} ${p.name}`;
  }

  function playHeroChoreography() {
    const greeting = document.querySelector("[data-hero-greeting]");
    const line1 = document.querySelector("[data-hero-line='1']");
    const line2 = document.querySelector("[data-hero-line='2']");
    const sageBox = document.querySelector("[data-hero-box]");
    const portraitMask = document.querySelector("[data-portrait-mask]");
    const portraitImg = document.querySelector("[data-portrait-img]");

    if (greeting) Motion.playSlideX(greeting, { x: -24, delay: 0.35, duration: 1.0 });
    if (line1) Motion.playLetterDrop(line1, { step: 0.042, delay: 0.05, duration: 1.1 });
    if (line2) Motion.playLetterDrop(line2, { step: 0.04, delay: 0.24, duration: 1.1 });
    if (sageBox) Motion.playFadeUp(sageBox, { y: 36, delay: 0.65, duration: 1.0 });
    if (portraitMask && portraitImg) {
      Motion.playPortraitReveal(portraitMask, portraitImg, { delay: 0.2, duration: 1.4 });
    }
  }

  renderSpecSheet();
  renderMarqueeBand();
  renderSelectedWorks();
  renderAchievements();
  renderBlogs();
  renderContactAndFooter();
  Motion.autoBind();

  requestAnimationFrame(() => playHeroChoreography());
  if (window.CaseReader) window.CaseReader.handleRoute();
})();
