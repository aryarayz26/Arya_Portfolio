(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const $ = (id) => document.getElementById(id);

  const primaryStudies = data.caseStudies.filter((study) => !study.supportingStudy);
  let activeFilter = "All";
  let activeMindId = data.mindBubbles[0].id;

  // Monochrome dither-card SVG diagrams (pure black & white architectural aesthetic)
  function renderMonochromeSvg(type) {
    const labelStyle = `font-family="IBM Plex Mono, monospace" font-size="11" font-weight="700"`;
    const subStyle = `font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#b8b8b8"`;

    if (type === "investigator") {
      return `
        <svg viewBox="0 0 760 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Runtime Investigation Copilot Flow">
          <rect x="12" y="24" width="156" height="136" rx="10" fill="#1b1b1b" stroke="#ffffff" stroke-width="1.5"/>
          <text x="26" y="48" ${labelStyle} fill="#ffffff">01. SIGNALS</text>
          <text x="26" y="72" ${subStyle}>• Metrics &amp; Heap</text>
          <text x="26" y="92" ${subStyle}>• Threads &amp; Logs</text>
          <text x="26" y="112" ${subStyle}>• Config Diffs</text>
          <text x="26" y="140" ${labelStyle} fill="#ffffff">READ-ONLY MCP</text>

          <line x1="168" y1="92" x2="202" y2="92" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 3"/>
          <polygon points="202,87 212,92 202,97" fill="#ffffff"/>

          <rect x="212" y="24" width="168" height="136" rx="10" fill="#1b1b1b" stroke="#ffffff" stroke-width="1.5"/>
          <text x="226" y="48" ${labelStyle} fill="#ffffff">02. AI ENGINE</text>
          <text x="226" y="72" ${subStyle}>• Multi-source join</text>
          <text x="226" y="92" ${subStyle}>• Ranked hypothesis</text>
          <rect x="226" y="114" width="138" height="28" rx="999" fill="#ffffff"/>
          <text x="242" y="132" ${labelStyle} fill="#000000">CITED EVIDENCE</text>

          <line x1="380" y1="92" x2="414" y2="92" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 3"/>
          <polygon points="414,87 424,92 414,97" fill="#ffffff"/>

          <rect x="424" y="24" width="154" height="136" rx="10" fill="#ffffff" stroke="#ffffff" stroke-width="1.5"/>
          <text x="438" y="48" ${labelStyle} fill="#000000">03. HITL GATE</text>
          <text x="438" y="74" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#3d3d3d">Operator verifies</text>
          <text x="438" y="92" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#3d3d3d">source &amp; confidence</text>
          <rect x="438" y="114" width="126" height="28" rx="999" fill="#000000"/>
          <text x="452" y="132" ${labelStyle} fill="#ffffff">APPROVE FIX</text>

          <line x1="578" y1="92" x2="612" y2="92" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 3"/>
          <polygon points="612,87 622,92 612,97" fill="#ffffff"/>

          <rect x="622" y="24" width="126" height="136" rx="10" fill="#1b1b1b" stroke="#ffffff" stroke-width="1.5"/>
          <text x="636" y="48" ${labelStyle} fill="#ffffff">04. OUTPUT</text>
          <text x="636" y="72" ${subStyle}>• Admin Script</text>
          <text x="636" y="92" ${subStyle}>• Support Bundle</text>
          <text x="636" y="112" ${subStyle}>• Audit Log</text>
          <text x="636" y="140" ${labelStyle} fill="#ffffff">NO AUTO-WRITE</text>
        </svg>
      `;
    }

    if (type === "handoff") {
      return `
        <svg viewBox="0 0 760 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Runtime Decision and Fix-Handoff Flow">
          <rect x="14" y="24" width="210" height="136" rx="10" fill="#1b1b1b" stroke="#ffffff" stroke-width="1.5"/>
          <text x="30" y="50" ${labelStyle} fill="#ffffff">DIAGNOSTIC LAYER</text>
          <text x="30" y="74" ${subStyle}>• Telemetry + known defects</text>
          <text x="30" y="94" ${subStyle}>• BYO-LLM / VPC inference</text>
          <text x="30" y="114" ${subStyle}>• Cited remediation diff</text>
          <text x="30" y="142" ${labelStyle} fill="#ffffff">OWNER: AI COPILOT</text>

          <line x1="224" y1="92" x2="268" y2="92" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 3"/>
          <polygon points="268,87 278,92 268,97" fill="#ffffff"/>

          <rect x="278" y="34" width="194" height="116" rx="10" fill="#ffffff" stroke="#ffffff" stroke-width="1.5"/>
          <text x="294" y="60" ${labelStyle} fill="#000000">APPROVAL HANDOFF</text>
          <text x="294" y="84" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#3d3d3d">Human reviews blast</text>
          <text x="294" y="102" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#3d3d3d">radius &amp; signs off</text>
          <rect x="294" y="114" width="160" height="24" rx="999" fill="#000000"/>
          <text x="314" y="130" ${labelStyle} fill="#ffffff">EXPLICIT GATE</text>

          <line x1="472" y1="92" x2="516" y2="92" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 3"/>
          <polygon points="516,87 526,92 516,97" fill="#ffffff"/>

          <rect x="526" y="24" width="220" height="136" rx="10" fill="#1b1b1b" stroke="#ffffff" stroke-width="1.5"/>
          <text x="542" y="50" ${labelStyle} fill="#ffffff">RUNTIME INTELLIGENCE</text>
          <text x="542" y="74" ${subStyle}>• Safe patch execution</text>
          <text x="542" y="94" ${subStyle}>• Post-fix verification</text>
          <text x="542" y="114" ${subStyle}>• Rollback &amp; audit trail</text>
          <text x="542" y="142" ${labelStyle} fill="#ffffff">OWNER: EXEC ENGINE</text>
        </svg>
      `;
    }

    if (type === "bmad") {
      return `
        <svg viewBox="0 0 760 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BMAD Specification Flow">
          <rect x="12" y="24" width="166" height="136" rx="10" fill="#1b1b1b" stroke="#ffffff" stroke-width="1.5"/>
          <text x="26" y="48" ${labelStyle} fill="#ffffff">5+ SOURCE DOCS</text>
          <text x="26" y="74" ${subStyle}>• Interviews (7)</text>
          <text x="26" y="94" ${subStyle}>• Survey (94)</text>
          <text x="26" y="114" ${subStyle}>• Arch Constraints</text>
          <text x="26" y="134" ${subStyle}>• Competitive Grid</text>

          <line x1="178" y1="92" x2="212" y2="92" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 3"/>
          <polygon points="212,87 222,92 212,97" fill="#ffffff"/>

          <rect x="222" y="24" width="174" height="136" rx="10" fill="#ffffff" stroke="#ffffff" stroke-width="1.5"/>
          <text x="236" y="48" ${labelStyle} fill="#000000">BMAD SYNTHESIS</text>
          <text x="236" y="74" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#3d3d3d">• Source Hierarchy</text>
          <text x="236" y="94" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#3d3d3d">• Facts vs Open Qs</text>
          <rect x="236" y="114" width="144" height="28" rx="999" fill="#000000"/>
          <text x="256" y="132" ${labelStyle} fill="#ffffff">9-SECTION PRD</text>

          <line x1="396" y1="92" x2="430" y2="92" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 3"/>
          <polygon points="430,87 440,92 430,97" fill="#ffffff"/>

          <rect x="440" y="24" width="154" height="136" rx="10" fill="#1b1b1b" stroke="#ffffff" stroke-width="1.5"/>
          <text x="454" y="48" ${labelStyle} fill="#ffffff">STORY STUDIO</text>
          <text x="454" y="74" ${subStyle}>• Clickable scenarios</text>
          <text x="454" y="94" ${subStyle}>• 14 Review Cycles</text>
          <text x="454" y="114" ${subStyle}>• Live trade-offs</text>

          <line x1="594" y1="92" x2="624" y2="92" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 3"/>
          <polygon points="624,87 634,92 624,97" fill="#ffffff"/>

          <rect x="634" y="24" width="114" height="136" rx="10" fill="#1b1b1b" stroke="#ffffff" stroke-width="1.5"/>
          <text x="648" y="54" ${labelStyle} fill="#ffffff">SIGNED OFF</text>
          <text x="648" y="84" ${labelStyle} fill="#ffffff">6–8 WKS</text>
          <text x="648" y="106" ${labelStyle} fill="#ffffff">→ DAYS</text>
          <text x="648" y="136" ${subStyle}>8/8 Milestones</text>
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 760 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DealPulse AI Pipeline">
        <rect x="12" y="24" width="164" height="136" rx="10" fill="#1b1b1b" stroke="#ffffff" stroke-width="1.5"/>
        <text x="26" y="48" ${labelStyle} fill="#ffffff">01. INPUTS</text>
        <text x="26" y="72" ${subStyle}>• 80+ Deal Interviews</text>
        <text x="26" y="92" ${subStyle}>• CRM Loss Notes</text>
        <text x="26" y="112" ${subStyle}>• Power BI Revenue</text>
        <text x="26" y="140" ${labelStyle} fill="#ffffff">PII REDACTED</text>

        <line x1="176" y1="92" x2="210" y2="92" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 3"/>
        <polygon points="210,87 220,92 210,97" fill="#ffffff"/>

        <rect x="220" y="24" width="174" height="136" rx="10" fill="#ffffff" stroke="#ffffff" stroke-width="1.5"/>
        <text x="234" y="48" ${labelStyle} fill="#000000">02. GROUNDED LLM</text>
        <text x="234" y="74" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#3d3d3d">• Gap vs Price tags</text>
        <text x="234" y="94" font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#3d3d3d">• Quote span links</text>
        <rect x="234" y="114" width="144" height="28" rx="999" fill="#000000"/>
        <text x="254" y="132" ${labelStyle} fill="#ffffff">F1 &gt; 0.85 EVAL</text>

        <line x1="394" y1="92" x2="428" y2="92" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 3"/>
        <polygon points="428,87 438,92 428,97" fill="#ffffff"/>

        <rect x="438" y="24" width="154" height="136" rx="10" fill="#1b1b1b" stroke="#ffffff" stroke-width="1.5"/>
        <text x="452" y="48" ${labelStyle} fill="#ffffff">03. GUARDRAILS</text>
        <text x="452" y="74" ${subStyle}>• &gt;=2 citations req.</text>
        <text x="452" y="94" ${subStyle}>• No CRM auto-write</text>
        <text x="452" y="114" ${subStyle}>• No rep scoring</text>

        <line x1="592" y1="92" x2="622" y2="92" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="4 3"/>
        <polygon points="622,87 632,92 622,97" fill="#ffffff"/>

        <rect x="632" y="24" width="116" height="136" rx="10" fill="#1b1b1b" stroke="#ffffff" stroke-width="1.5"/>
        <text x="644" y="48" ${labelStyle} fill="#ffffff">04. OUTPUT</text>
        <text x="644" y="74" ${subStyle}>• Ranked Gaps</text>
        <text x="644" y="94" ${subStyle}>• Battlecards</text>
        <text x="644" y="114" ${subStyle}>• QBR Briefs</text>
      </svg>
    `;
  }

  function initInteractiveRoom() {
    const room = $("room");
    const spotlight = $("room-spotlight");
    const toggle = $("lights-toggle");
    const label = $("lights-label");
    const hint = $("room-hint");
    const explore = $("room-explore");

    if (!room || !toggle) return;

    room.addEventListener("mousemove", (e) => {
      const rect = room.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      spotlight.style.setProperty("--mx", `${x}%`);
      spotlight.style.setProperty("--my", `${y}%`);
    });

    toggle.addEventListener("click", () => {
      const isLit = room.getAttribute("data-lit") === "true";
      const next = !isLit;
      room.setAttribute("data-lit", String(next));
      toggle.setAttribute("aria-pressed", String(next));
      label.textContent = next ? "LIGHTS OFF" : "LIGHTS ON";
      hint.textContent = next
        ? "WORKSPACE ILLUMINATED — STEP INTO THE PORTFOLIO"
        : "MOVE YOUR CURSOR TO LOOK AROUND";
      explore.classList.toggle("hidden", !next);
    });
  }

  function renderProfile() {
    const p = data.profile;
    document.title = `${p.name} — ${p.roleTitle}`;
    $("brand-initials").textContent = p.initials;
    $("brand-name").textContent = p.name.toUpperCase();
    $("availability-pill").textContent = p.availability.toUpperCase();
    $("hero-subheadline").textContent = p.subheadline;
    $("resume-link").href = p.resumeUrl;
    $("dossier-location").textContent = p.location.toUpperCase();
    $("dossier-initials").textContent = p.initials;

    $("about-bio").textContent =
      "I am a Certified Scrum Product Owner. At IBM, I used interviews, surveys, and competitive research to define product requirements and work with engineers on enterprise AI and platform workflows.";

    $("snapshot-stats").innerHTML = p.snapshotStats
      .map(
        (s) => `
        <div class="spec-mini-cell">
          <div class="spec-mini-val">${esc(s.value)}</div>
          <div class="spec-mini-lbl">${esc(s.label)}</div>
        </div>
      `
      )
      .join("");

    $("contact-actions").innerHTML = `
      <a class="pill-btn pill-btn-solid" href="mailto:${esc(p.email)}">${esc(p.email)} →</a>
      <a class="pill-btn pill-btn-outline" href="${esc(p.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>
    `;

    $("footer-contact").innerHTML = `
      <a class="footer-link" href="mailto:${esc(p.email)}">${esc(p.email)}</a>
      <a class="footer-link" href="${esc(p.linkedin)}" target="_blank" rel="noopener">linkedin.com/in/arya-sobha ↗</a>
      <p class="footer-copy" style="margin-top:6px;">${esc(p.location)} • ${esc(p.travel)}</p>
    `;

    $("footer-cases").innerHTML = primaryStudies
      .map(
        (cs) => `
        <a class="footer-link" href="#case-study/${esc(cs.slug)}">${esc(cs.title)}</a>
      `
      )
      .join("");

    $("footer-copy").textContent = `© ${new Date().getFullYear()} ${p.name.toUpperCase()}`;
  }

  function renderMindBubbles() {
    $("mind-tabs").innerHTML = data.mindBubbles
      .map(
        (m) => `
        <button
          type="button"
          class="mind-pill ${m.id === activeMindId ? "active" : ""}"
          data-mind="${esc(m.id)}"
          role="tab"
          aria-selected="${m.id === activeMindId}"
        >${esc(m.label)}</button>
      `
      )
      .join("");

    $("mind-tabs").querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeMindId = btn.getAttribute("data-mind");
        renderMindBubbles();
      });
    });

    const active = data.mindBubbles.find((m) => m.id === activeMindId) || data.mindBubbles[0];
    $("mind-panel").innerHTML = `
      <h3 class="mind-detail-head">${esc(active.headline)}</h3>
      <div class="mind-grid">
        ${active.points
          .map(
            (pt) => `
            <div class="mind-item">
              <h4>${esc(pt.title)}</h4>
              <p>${esc(pt.detail)}</p>
            </div>
          `
          )
          .join("")}
      </div>
      <p class="mind-takeaway"><strong>${esc(active.takeaway)}</strong></p>
    `;
  }

  function renderBentoBackground() {
    const b = data.bentoBackground;

    $("bento-exp").innerHTML = `
      <h3 class="bento-heading">01. EXPERIENCE &amp; EDUCATION.</h3>
      ${b.experience
        .map(
          (e) => `
          <div class="exp-row ${e.highlight ? "is-now" : ""}">
            <div class="exp-top">
              <span class="exp-role">${esc(e.role)}</span>
              <span class="pill-tag ${e.highlight ? "pill-tag-dark" : ""}">${esc(e.period)}</span>
            </div>
            <div class="exp-org">${esc(e.org)}</div>
            <p class="exp-note">${esc(e.note)}</p>
          </div>
        `
        )
        .join("")}
    `;

    $("bento-skills").innerHTML = `
      <h3 class="bento-heading">02. AI &amp; PM SKILLS.</h3>
      <ul class="skill-list">
        ${b.skills
          .map(
            (s) => `
            <li>
              <span class="skill-idx">${esc(s.num)}</span>
              <span>${esc(s.name)}</span>
            </li>
          `
          )
          .join("")}
      </ul>
    `;

    $("bento-toolkit").innerHTML = `
      <h3 class="bento-heading">03. METHODS &amp; STACK.</h3>
      <div class="toolkit-grid">
        ${b.toolkit
          .map(
            (t) => `
            <div class="tool-tile">
              <div class="tool-abbr">${esc(t.abbr)}</div>
              <div class="tool-name">${esc(t.name)}</div>
            </div>
          `
          )
          .join("")}
      </div>
    `;

    $("bento-creds").innerHTML = `
      <h3 class="bento-heading">04. CREDENTIALS &amp; MOBILITY.</h3>
      <div class="cred-stack">
        ${b.credentials
          .map(
            (c) => `
            <div class="cred-row">
              <strong>${esc(c.title)}</strong>
              <span>${esc(c.meta)}</span>
            </div>
          `
          )
          .join("")}
      </div>
    `;
  }

  function getCategories() {
    const set = new Set(["All"]);
    primaryStudies.forEach((cs) => set.add(cs.category.split("•")[0].trim()));
    return Array.from(set);
  }

  function renderFilters() {
    const cats = getCategories();
    $("category-filters").innerHTML = cats
      .map(
        (cat) => `
        <button
          type="button"
          class="filter-pill ${cat === activeFilter ? "active" : ""}"
          data-filter="${esc(cat)}"
        >${esc(cat)}</button>
      `
      )
      .join("");

    $("category-filters").querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-filter");
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const list =
      activeFilter === "All"
        ? primaryStudies
        : primaryStudies.filter((cs) => cs.category.startsWith(activeFilter));

    $("projects-grid").innerHTML = list
      .map(
        (cs) => `
        <a class="work-card" href="#case-study/${esc(cs.slug)}">
          <div>
            <div class="work-index-row">
              <span class="pill-tag">${esc(cs.type)}</span>
            </div>

            <div class="work-dither-thumb">${renderMonochromeSvg(cs.diagramType)}</div>

            <h3 class="work-title">${esc(cs.title)}</h3>
            <p class="work-summary">${esc(cs.tagline)}</p>
          </div>

          <div>
            <table class="work-spec-table">
              <tbody>
                ${cs.specTable
                  .map(
                    (row) => `
                    <tr>
                      <td>${esc(row.k)}</td>
                      <td>${esc(row.v)}</td>
                    </tr>
                  `
                  )
                  .join("")}
              </tbody>
            </table>

            <span class="work-open-link">Read case study</span>
          </div>
        </a>
      `
      )
      .join("");

  }

  function formatCurrency(num) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0
    }).format(num);
  }

  function renderRoadmapItems(items, isCut) {
    return items
      .map((item) => {
        if (typeof item === "string") {
          return `<li><strong>✓ ${esc(item)}</strong></li>`;
        }
        return `
          <li>
            <strong class="${isCut ? "rm-cut-name" : ""}">${esc(item.name)}</strong>
            <span>${esc(item.why)}</span>
          </li>
        `;
      })
      .join("");
  }

  function renderCaseStudyReader(slug) {
    const idx = data.caseStudies.findIndex((c) => c.slug === slug);
    if (idx === -1) {
      showHome();
      return;
    }

    const cs = data.caseStudies[idx];
    const collapseEconomics = cs.slug === "enterprise-runtime-ai-investigator";
    const primaryIndex = primaryStudies.indexOf(cs);
    const nextCs = primaryStudies[(primaryIndex + 1) % primaryStudies.length];
    const related = data.caseStudies.find((study) => study.slug === cs.relatedStudy);

    $("home-view").classList.add("hidden");
    const reader = $("case-study-view");
    reader.classList.remove("hidden");

    reader.innerHTML = `
      <div class="container">
        <div class="reader-topbar">
          <a href="#works" class="pill-btn pill-btn-outline" style="padding:8px 16px;">← Back to works</a>
          <button type="button" class="pill-btn pill-btn-solid" id="print-prd-btn" style="padding:8px 16px;">Print / Save PDF ↓</button>
        </div>

        <header class="reader-header">
          <div class="reader-index-line">
            <span class="pill-tag">${esc(cs.category)}</span>
            <span class="pill-tag pill-tag-dark">${esc(cs.type)}</span>
            <span class="mono-micro">${esc(cs.readTime)}</span>
          </div>
          <h1 class="reader-title" id="case-title" tabindex="-1">${esc(cs.title)}</h1>
          <p class="reader-tagline">${esc(cs.tagline)}</p>
        </header>

        <div class="reader-diagram-card">
          ${renderMonochromeSvg(cs.diagramType)}
          <p class="reader-diagram-cap">Architecture &amp; control-flow blueprint — confidential client and internal metrics omitted.</p>
        </div>

        <div class="reader-metrics">
          ${cs.metrics
            .map(
              (m, i) => `
              <div class="reader-metric-card ${i === 0 ? "inverted" : ""}">
                <div class="reader-metric-val">${esc(m.value)}</div>
                <div class="reader-metric-lbl">${esc(m.label)}</div>
              </div>
            `
            )
            .join("")}
        </div>

        ${cs.evidence ? `
          <section class="reader-card">
            <h2>Requirements excerpt</h2>
            <p>Adapted from the WebSphere investigation specification.</p>
            <ol class="evidence-chain">
              ${cs.evidence.map(({ label, detail }) => `
                <li><strong>${esc(label)}</strong><p>${esc(detail)}</p></li>
              `).join("")}
            </ol>
            ${related ? `<a href="#case-study/${esc(related.slug)}">Read how I used BMAD and WAS AI Story Studio</a>` : ""}
          </section>
        ` : ""}

        <section class="reader-card">
          <h2>Scope and roadmap</h2>
          <div class="rm-cols">
            <div class="rm-col rm-col-v1">
              <div class="rm-col-head">
                <span>${esc(cs.roadmap.v1.title)}</span>
                <span class="rm-tag">${esc(cs.roadmap.v1.badge)}</span>
              </div>
              <ul class="rm-list">${renderRoadmapItems(cs.roadmap.v1.items, false)}</ul>
            </div>

            <div class="rm-col">
              <div class="rm-col-head">
                <span>${esc(cs.roadmap.v11.title)}</span>
                <span class="rm-tag">${esc(cs.roadmap.v11.badge)}</span>
              </div>
              <ul class="rm-list">${renderRoadmapItems(cs.roadmap.v11.items, false)}</ul>
            </div>

            <div class="rm-col">
              <div class="rm-col-head">
                <span>${esc(cs.roadmap.v12.title)}</span>
                <span class="rm-tag">${esc(cs.roadmap.v12.badge)}</span>
              </div>
              <ul class="rm-list">${renderRoadmapItems(cs.roadmap.v12.items, false)}</ul>
            </div>

            <div class="rm-col rm-col-cut">
              <div class="rm-col-head">
                <span>${esc(cs.roadmap.cut.title)}</span>
                <span class="rm-tag">${esc(cs.roadmap.cut.badge)}</span>
              </div>
              <ul class="rm-list">${renderRoadmapItems(cs.roadmap.cut.items, true)}</ul>
            </div>
          </div>
        </section>

        <section class="reader-card">
          <h2>End-to-End AI &amp; Human Control Flow</h2>
          <div class="flow-grid">
            ${cs.flowSteps
              .map(
                (st) => `
                <div class="flow-step">
                  <h4>${esc(st.step)}</h4>
                  <p>${esc(st.detail)}</p>
                </div>
              `
              )
              .join("")}
          </div>
        </section>

        <section class="narrative-grid">
          <div class="narrative-card">
            <h3>Challenge</h3>
            <p>${esc(cs.challenge)}</p>
          </div>

          <div class="narrative-card">
            <h3>Approach</h3>
            <ul class="narrative-list">
              ${cs.approach.map((a) => `<li>${esc(a)}</li>`).join("")}
            </ul>
          </div>

          <div class="narrative-card full">
            <h3>Result &amp; Product Judgment</h3>
            <p>${esc(cs.result)}</p>
          </div>
        </section>

        ${collapseEconomics
          ? '<details class="reader-card"><summary>Explore the illustrative economics model</summary>'
          : '<section class="reader-card"><h2>Illustrative economics model</h2>'}
          <p>All inputs are assumptions. These estimates are not measured customer savings.</p>
          <div class="econ-grid">
            <div class="econ-controls">
              <div class="slider-group">
                <label for="econ-volume">
                  <span>${esc(cs.economics.volumeLabel)}</span>
                  <strong id="econ-volume-val">${cs.economics.defaultMonthlyTickets.toLocaleString()}</strong>
                </label>
                <input
                  id="econ-volume"
                  type="range"
                  min="500"
                  max="20000"
                  step="100"
                  value="${cs.economics.defaultMonthlyTickets}"
                />
              </div>
              <div class="slider-group">
                <label for="econ-rate">
                  <span>${esc(cs.economics.rateLabel)}</span>
                  <strong id="econ-rate-val">${cs.economics.defaultResolutionRate}%</strong>
                </label>
                <input
                  id="econ-rate"
                  type="range"
                  min="10"
                  max="90"
                  step="5"
                  value="${cs.economics.defaultResolutionRate}"
                />
              </div>
            </div>
            <div class="econ-results">
              <div class="econ-stat">
                <div class="econ-stat-val" id="econ-savings">—</div>
                <div class="econ-stat-lbl">Gross Monthly Savings</div>
              </div>
              <div class="econ-stat">
                <div class="econ-stat-val" id="econ-cogs">—</div>
                <div class="econ-stat-lbl">Est. Inference COGS</div>
              </div>
              <div class="econ-stat">
                <div class="econ-stat-val" id="econ-net">—</div>
                <div class="econ-stat-lbl">Net Monthly Value</div>
              </div>
              <div class="econ-stat">
                <div class="econ-stat-val" id="econ-annual">—</div>
                <div class="econ-stat-lbl">Annualized Run-Rate</div>
              </div>
            </div>
          </div>
        ${collapseEconomics ? "</details>" : "</section>"}

        <dl class="meta-dl">
          ${cs.metadata
            .map(
              (m) => `
              <div>
                <dt>${esc(m.label)}</dt>
                <dd>${esc(m.value)}</dd>
              </div>
            `
            )
            .join("")}
        </dl>

        <div class="reader-pagination">
          <a href="#works" class="pill-btn pill-btn-outline">← All works</a>
          <a href="#case-study/${esc(nextCs.slug)}" class="pill-btn pill-btn-solid">Next: ${esc(nextCs.title)} →</a>
        </div>
      </div>
    `;

    $("print-prd-btn").addEventListener("click", () => window.print());

    const volInput = $("econ-volume");
    const rateInput = $("econ-rate");
    const updateEconomics = () => {
      const vol = Number(volInput.value);
      const rate = Number(rateInput.value);
      $("econ-volume-val").textContent = vol.toLocaleString();
      $("econ-rate-val").textContent = `${rate}%`;

      const savedUnits = vol * (rate / 100);
      const gross = savedUnits * cs.economics.costPerHumanTicket;
      const cogs = vol * cs.economics.aiCostPerTicket;
      const net = gross - cogs;

      $("econ-savings").textContent = formatCurrency(gross);
      $("econ-cogs").textContent = formatCurrency(cogs);
      $("econ-net").textContent = formatCurrency(net);
      $("econ-annual").textContent = formatCurrency(net * 12);
    };

    volInput.addEventListener("input", updateEconomics);
    rateInput.addEventListener("input", updateEconomics);
    updateEconomics();

    $("case-title").focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function showHome(scrollAnchor) {
    const returningFromCase = !$("case-study-view").classList.contains("hidden");
    $("case-study-view").classList.add("hidden");
    $("home-view").classList.remove("hidden");
    if (scrollAnchor) {
      if (scrollAnchor === "top") {
        window.scrollTo({ top: 0 });
        return;
      }
      const target = $(scrollAnchor);
      if (target) {
        if (returningFromCase) target.focus({ preventScroll: true });
        target.scrollIntoView();
      }
    }
  }

  function handleRoute() {
    const hash = window.location.hash || "";
    if (hash.startsWith("#case-study/")) {
      const slug = hash.replace("#case-study/", "").trim();
      renderCaseStudyReader(slug);
    } else {
      const anchor = hash.startsWith("#") ? hash.slice(1) : "";
      showHome(anchor);
    }
  }

  initInteractiveRoom();
  renderProfile();
  renderMindBubbles();
  renderBentoBackground();
  renderFilters();
  renderProjects();
  handleRoute();
  window.addEventListener("hashchange", handleRoute);
})();
