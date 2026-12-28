/* ==========================================================================
   CASE STUDY READER — Sage & Cream Editorial View (#case-study/<slug>)
   Preserves full PRD depth (metrics, evidence chain, V1/V1.1/V1.2/Cut roadmap,
   HITL flow, narrative, collapsible economics calculator, print/PDF).
   ========================================================================== */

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

  const formatCurrency = (num) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(num);

  function renderDiagramSvg(type) {
    const label = `font-family="IBM Plex Mono, monospace" font-size="11" font-weight="600"`;
    const sub = `font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#4a5a4c"`;
    const subLight = `font-family="IBM Plex Mono, monospace" font-size="9.5" fill="#dce1d1"`;

    if (type === "investigator") {
      return `
        <svg viewBox="0 0 760 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Runtime Investigation Copilot Flow">
          <rect x="10" y="18" width="156" height="134" fill="#fdfdf8" stroke="#26302a" stroke-width="1.5"/>
          <text x="24" y="42" ${label} fill="#26302a">01. SIGNALS</text>
          <text x="24" y="68" ${sub}>• Metrics &amp; Heap</text>
          <text x="24" y="88" ${sub}>• Threads &amp; Logs</text>
          <text x="24" y="108" ${sub}>• Config Diffs</text>
          <text x="24" y="136" ${label} fill="#26302a">READ-ONLY MCP</text>

          <line x1="166" y1="85" x2="202" y2="85" stroke="#26302a" stroke-width="1.5" stroke-dasharray="4 3"/>
          <polygon points="202,80 212,85 202,90" fill="#26302a"/>

          <rect x="212" y="18" width="166" height="134" fill="#fdfdf8" stroke="#26302a" stroke-width="1.5"/>
          <text x="226" y="42" ${label} fill="#26302a">02. AI ENGINE</text>
          <text x="226" y="68" ${sub}>• Multi-source join</text>
          <text x="226" y="88" ${sub}>• Ranked hypothesis</text>
          <rect x="226" y="108" width="136" height="28" fill="#26302a"/>
          <text x="242" y="126" ${label} fill="#f6f5ed">CITED EVIDENCE</text>

          <line x1="378" y1="85" x2="414" y2="85" stroke="#26302a" stroke-width="1.5" stroke-dasharray="4 3"/>
          <polygon points="414,80 424,85 414,90" fill="#26302a"/>

          <rect x="424" y="18" width="154" height="134" fill="#26302a" stroke="#26302a" stroke-width="1.5"/>
          <text x="438" y="42" ${label} fill="#f6f5ed">03. HITL GATE</text>
          <text x="438" y="68" ${subLight}>Operator verifies</text>
          <text x="438" y="88" ${subLight}>source &amp; risk</text>
          <rect x="438" y="108" width="124" height="28" fill="#e8ebe0"/>
          <text x="454" y="126" ${label} fill="#26302a">APPROVE FIX</text>

          <line x1="578" y1="85" x2="614" y2="85" stroke="#26302a" stroke-width="1.5" stroke-dasharray="4 3"/>
          <polygon points="614,80 624,85 614,90" fill="#26302a"/>

          <rect x="624" y="18" width="126" height="134" fill="#fdfdf8" stroke="#26302a" stroke-width="1.5"/>
          <text x="638" y="42" ${label} fill="#26302a">04. OUTPUT</text>
          <text x="638" y="68" ${sub}>• Admin Script</text>
          <text x="638" y="88" ${sub}>• L2 Bundle</text>
          <text x="638" y="108" ${sub}>• Audit Log</text>
          <text x="638" y="136" ${label} fill="#26302a">NO AUTO-WRITE</text>
        </svg>
      `;
    }

    if (type === "bmad") {
      return `
        <svg viewBox="0 0 760 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BMAD Specification Flow">
          <rect x="10" y="18" width="166" height="134" fill="#fdfdf8" stroke="#26302a" stroke-width="1.5"/>
          <text x="24" y="42" ${label} fill="#26302a">5+ SOURCE DOCS</text>
          <text x="24" y="68" ${sub}>• Interviews (7)</text>
          <text x="24" y="88" ${sub}>• Survey (94)</text>
          <text x="24" y="108" ${sub}>• 12-Tool Matrix</text>
          <text x="24" y="128" ${sub}>• Arch Constraints</text>

          <line x1="176" y1="85" x2="212" y2="85" stroke="#26302a" stroke-width="1.5" stroke-dasharray="4 3"/>
          <polygon points="212,80 222,85 212,90" fill="#26302a"/>

          <rect x="222" y="18" width="174" height="134" fill="#26302a" stroke="#26302a" stroke-width="1.5"/>
          <text x="236" y="42" ${label} fill="#f6f5ed">BMAD SYNTHESIS</text>
          <text x="236" y="68" ${subLight}>• Append-only log</text>
          <text x="236" y="88" ${subLight}>• Facts vs Open Qs</text>
          <rect x="236" y="108" width="144" height="28" fill="#e8ebe0"/>
          <text x="268" y="126" ${label} fill="#26302a">SPEC.md</text>

          <line x1="396" y1="85" x2="432" y2="85" stroke="#26302a" stroke-width="1.5" stroke-dasharray="4 3"/>
          <polygon points="432,80 442,85 432,90" fill="#26302a"/>

          <rect x="442" y="18" width="156" height="134" fill="#fdfdf8" stroke="#26302a" stroke-width="1.5"/>
          <text x="456" y="42" ${label} fill="#26302a">STORY STUDIO</text>
          <text x="456" y="68" ${sub}>• Live scenarios</text>
          <text x="456" y="88" ${sub}>• 14 Review Cycles</text>
          <text x="456" y="108" ${sub}>• 9 Build Stories</text>

          <line x1="598" y1="85" x2="626" y2="85" stroke="#26302a" stroke-width="1.5" stroke-dasharray="4 3"/>
          <polygon points="626,80 636,85 626,90" fill="#26302a"/>

          <rect x="636" y="18" width="114" height="134" fill="#fdfdf8" stroke="#26302a" stroke-width="1.5"/>
          <text x="650" y="48" ${label} fill="#26302a">SIGNED OFF</text>
          <text x="650" y="80" ${label} fill="#26302a">6–8 WKS</text>
          <text x="650" y="100" ${label} fill="#26302a">→ DAYS</text>
          <text x="650" y="130" ${sub}>8/8 Milestones</text>
        </svg>
      `;
    }

    return `
      <svg viewBox="0 0 760 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Runtime Intelligence Workflow">
        <rect x="12" y="18" width="212" height="134" fill="#fdfdf8" stroke="#26302a" stroke-width="1.5"/>
        <text x="28" y="44" ${label} fill="#26302a">EXISTING WORKFLOWS</text>
        <text x="28" y="70" ${sub}>• Anomaly alerts</text>
        <text x="28" y="90" ${sub}>• Internal dashboards</text>
        <text x="28" y="110" ${sub}>• AI clients (MCP)</text>
        <text x="28" y="136" ${label} fill="#26302a">COMPLEMENT STACK</text>

        <line x1="224" y1="85" x2="268" y2="85" stroke="#26302a" stroke-width="1.5" stroke-dasharray="4 3"/>
        <polygon points="268,80 278,85 268,90" fill="#26302a"/>

        <rect x="278" y="24" width="194" height="122" fill="#26302a" stroke="#26302a" stroke-width="1.5"/>
        <text x="294" y="52" ${label} fill="#f6f5ed">APPROVE &amp; VERIFY</text>
        <text x="294" y="78" ${subLight}>Review recommended fix</text>
        <text x="294" y="98" ${subLight}>Verify impact &amp; risk</text>
        <rect x="294" y="112" width="160" height="24" fill="#e8ebe0"/>
        <text x="318" y="128" ${label} fill="#26302a">EXPLICIT GATE</text>

        <line x1="472" y1="85" x2="516" y2="85" stroke="#26302a" stroke-width="1.5" stroke-dasharray="4 3"/>
        <polygon points="516,80 526,85 516,90" fill="#26302a"/>

        <rect x="526" y="18" width="222" height="134" fill="#fdfdf8" stroke="#26302a" stroke-width="1.5"/>
        <text x="542" y="44" ${label} fill="#26302a">REUSABLE SKILLS</text>
        <text x="542" y="70" ${sub}>• Capture verified fixes</text>
        <text x="542" y="90" ${sub}>• Save checks &amp; playbooks</text>
        <text x="542" y="110" ${sub}>• L2 escalation bundle</text>
        <text x="542" y="136" ${label} fill="#26302a">COMPOUNDING VALUE</text>
      </svg>
    `;
  }

  function renderRoadmapItems(items, isCut) {
    return items
      .map(
        (item) => `
        <li>
          <strong class="${isCut ? "rm-cut" : ""}">${esc(item.name)}</strong>
          <span>${esc(item.why)}</span>
        </li>
      `
      )
      .join("");
  }

  function renderReader(slug) {
    const home = document.getElementById("home-view");
    const reader = document.getElementById("case-study-view");
    if (!home || !reader) return;

    const idx = data.caseStudies.findIndex((c) => c.slug === slug);
    if (idx === -1) {
      showHome("works");
      return;
    }

    const cs = data.caseStudies[idx];
    const nextCs = data.caseStudies[(idx + 1) % data.caseStudies.length];

    home.hidden = true;
    reader.classList.remove("hidden");
    reader.hidden = false;

    reader.innerHTML = `
      <div class="shell">
        <div class="reader-topbar">
          <a href="#works" class="btn btn-ghost" data-back-home>← Back to works</a>
          <button type="button" class="btn btn-solid" id="reader-print-btn">Print / Save PDF</button>
        </div>

        <header>
          <div class="reader-kicker-row">
            <span class="reader-pill">${esc(cs.index)} ${esc(cs.category)}</span>
            <span class="reader-pill reader-pill-dark">${esc(cs.type)}</span>
            <span class="reader-pill">${esc(cs.readTime)}</span>
          </div>
          <h1 class="reader-title" id="case-title" tabindex="-1">${esc(cs.title)}</h1>
          <p class="reader-tagline">${esc(cs.tagline)}</p>
        </header>

        <figure class="reader-hero-figure">
          ${cs.artifactImage
            ? `<img class="reader-artifact-img" src="${esc(cs.artifactImage)}" alt="${esc(cs.artifactAlt || cs.title)}">`
            : renderDiagramSvg(cs.diagramType)}
          <figcaption class="reader-fig-cap">${esc(cs.artifactCaption || "Architecture & control-flow blueprint — internal revenue and private contact details omitted.")}</figcaption>
        </figure>

        <div class="reader-metrics">
          ${cs.metrics
            .map(
              (m, i) => `
              <div class="reader-metric ${i === 0 ? "is-dark" : ""}">
                <div class="reader-metric-val">${esc(m.value)}</div>
                <div class="reader-metric-lbl">${esc(m.label)}</div>
              </div>
            `
            )
            .join("")}
        </div>

        <section class="reader-panel">
          <h2>Key evidence &amp; product decisions</h2>
          <ol class="evidence-grid">
            ${cs.evidence
              .map(
                (ev) => `
                <li>
                  <strong>${esc(ev.label)}</strong>
                  <p>${esc(ev.detail)}</p>
                </li>
              `
              )
              .join("")}
          </ol>
        </section>

        <section class="reader-panel">
          <h2>Scope &amp; roadmap</h2>
          <div class="rm-cols">
            <div class="rm-col rm-col-v1">
              <div class="rm-head"><span>${esc(cs.roadmap.v1.title)}</span><span class="rm-badge">${esc(cs.roadmap.v1.badge)}</span></div>
              <ul class="rm-list">${renderRoadmapItems(cs.roadmap.v1.items, false)}</ul>
            </div>
            <div class="rm-col">
              <div class="rm-head"><span>${esc(cs.roadmap.v11.title)}</span><span class="rm-badge">${esc(cs.roadmap.v11.badge)}</span></div>
              <ul class="rm-list">${renderRoadmapItems(cs.roadmap.v11.items, false)}</ul>
            </div>
            <div class="rm-col">
              <div class="rm-head"><span>${esc(cs.roadmap.v12.title)}</span><span class="rm-badge">${esc(cs.roadmap.v12.badge)}</span></div>
              <ul class="rm-list">${renderRoadmapItems(cs.roadmap.v12.items, false)}</ul>
            </div>
            <div class="rm-col rm-col-cut">
              <div class="rm-head"><span>${esc(cs.roadmap.cut.title)}</span><span class="rm-badge">${esc(cs.roadmap.cut.badge)}</span></div>
              <ul class="rm-list">${renderRoadmapItems(cs.roadmap.cut.items, true)}</ul>
            </div>
          </div>
        </section>

        <section class="reader-panel">
          <h2>End-to-end AI &amp; human control flow</h2>
          <div class="flow-steps-grid">
            ${cs.flowSteps
              .map(
                (st) => `
                <div class="flow-step-card">
                  <h4>${esc(st.step)}</h4>
                  <p>${esc(st.detail)}</p>
                </div>
              `
              )
              .join("")}
          </div>
        </section>

        <div class="reader-narrative">
          <section class="reader-panel">
            <h2>Challenge</h2>
            <p>${esc(cs.challenge)}</p>
          </section>
          <section class="reader-panel">
            <h2>Approach</h2>
            <ul>${cs.approach.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
          </section>
          <section class="reader-panel full">
            <h2>Result &amp; product judgment</h2>
            <p>${esc(cs.result)}</p>
          </section>
        </div>

        ${cs.successMetrics ? `
          <section class="reader-panel">
            <h2>Success metrics &amp; AI guardrails (PRD targets)</h2>
            <p class="reader-panel-note">Targets and counter-metrics defined for Phase 1 evaluation — clearly separated from measured post-launch results.</p>
            <div class="sm-table-wrap">
              <table class="sm-table">
                <thead>
                  <tr><th>Metric</th><th>Target</th><th>Validation Method &amp; Guardrail</th></tr>
                </thead>
                <tbody>
                  ${cs.successMetrics
                    .map(
                      (sm) => `
                      <tr class="${sm.guardrail ? "is-guardrail" : ""}">
                        <td>${esc(sm.metric)}</td>
                        <td class="sm-target">${esc(sm.target)}</td>
                        <td>${esc(sm.note)}</td>
                      </tr>
                    `
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </section>
        ` : ""}

        ${cs.prdStories ? `
          <section class="reader-panel">
            <h2>Sample PRD stories &amp; acceptance criteria</h2>
            <p class="reader-panel-note">Excerpted from the sanitized Phase 1 backlog (6 epics, 13 user stories total).</p>
            <div class="stories-grid">
              ${cs.prdStories
                .map(
                  (st) => `
                  <article class="story-card">
                    <div class="story-card-head">
                      <span>${esc(st.id)}</span>
                      <span class="story-pri">${esc(st.priority)}</span>
                    </div>
                    <h4>${esc(st.title)}</h4>
                    <p class="story-as">${esc(st.story)}</p>
                    <p class="story-ac"><strong>AC:</strong> ${esc(st.ac)}</p>
                  </article>
                `
                )
                .join("")}
            </div>
          </section>
        ` : ""}

        ${cs.quotes ? `
          <section class="reader-panel">
            <h2>Research synthesis — anonymized customer signals</h2>
            <p class="reader-panel-note">Themes synthesized from 7 enterprise interviews (38 gaps) and a 94-respondent Java 8 EOS survey. Individual contact names omitted.</p>
            <div class="quotes-grid">
              ${cs.quotes
                .map(
                  (q) => `
                  <figure class="quote-card">
                    <blockquote>“${esc(q.text)}”</blockquote>
                    <figcaption>${esc(q.role)}</figcaption>
                  </figure>
                `
                )
                .join("")}
            </div>
          </section>
        ` : ""}

        ${cs.reflection ? `
          <section class="reader-panel reflection-panel">
            <h2>What I’d do differently</h2>
            <p style="margin:0;color:var(--ink);line-height:1.65;">${esc(cs.reflection)}</p>
          </section>
        ` : ""}

        <dl class="reader-meta-dl">
          ${cs.metadata.map((m) => `<div><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`).join("")}
        </dl>

        <div class="reader-pagination">
          <a href="#works" class="btn btn-ghost" data-back-home>← All works</a>
          <a href="#case-study/${esc(nextCs.slug)}" class="btn btn-solid">Next: ${esc(nextCs.shortTitle)} <span class="btn-arrow">→</span></a>
        </div>
      </div>
    `;

    const printBtn = document.getElementById("reader-print-btn");
    if (printBtn) printBtn.addEventListener("click", () => window.print());

    reader.querySelectorAll("[data-back-home]").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (history.replaceState) history.replaceState(null, "", "#works");
        showHome("works");
      });
    });

    if (window.SmoothScroll?.resetScroll) {
      window.SmoothScroll.resetScroll();
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.getElementById("case-title")?.focus({ preventScroll: true });
    });
  }

  function showHome(anchor) {
    const home = document.getElementById("home-view");
    const reader = document.getElementById("case-study-view");
    if (!home || !reader) return;
    const wasCase = !reader.hidden;
    reader.hidden = true;
    reader.classList.add("hidden");
    home.hidden = false;

    if (anchor && anchor !== "top") {
      const target = document.getElementById(anchor);
      if (target) {
        if (wasCase) {
          requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
        }
      }
    }
  }

  function handleRoute() {
    const hash = window.location.hash || "";
    if (hash.startsWith("#case-study/")) {
      renderReader(hash.replace("#case-study/", "").trim());
    } else {
      showHome(hash.startsWith("#") ? hash.slice(1) : "");
    }
  }

  window.addEventListener("hashchange", handleRoute);
  window.CaseReader = { handleRoute };
})();
