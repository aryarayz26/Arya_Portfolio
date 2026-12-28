/* ==========================================================================
   BMAD MULTI-AGENT WORKFLOW — Interactive Tech/AI Pipeline (Step 6)
   Replaces Jiya's flashlight room with an interactive diagram of Arya's
   BMAD Multi-Agent Workflow (exact agents & artifacts from her diagram):
   ANALYST -> Product Brief -> PM -> PRD -> UX -> SPEC.md -> ARCHITECT
   -> User Stories -> DEVELOPER -> Code & Tests
   Feedback loop: DEVELOPER -> DECISION LOG -> Regenerates SPEC.md
   ========================================================================== */

(function () {
  const host = document.getElementById("bmad-pipeline-root");
  const data = window.PORTFOLIO_DATA?.bmadWorkflow;
  if (!host || !data) return;

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const agentDetails = {
    analyst: {
      title: "Analyst Agent",
      artifact: "Product Brief",
      summary: "Synthesized 7 enterprise discovery accounts, 94 survey responses, and a 12-tool AIOps benchmark into structured opportunity areas and constraints.",
      guardrail: "Separates verified evidence from open assumptions before product scoping begins."
    },
    pm: {
      title: "PM Agent",
      artifact: "PRD (9 Sections)",
      summary: "Converted the Product Brief into 5 strategic pillars, CAP-1 to CAP-7 capability definitions, MVP non-goals, and measurable success criteria.",
      guardrail: "Defers autonomous auto-remediation to Phase 2 so Phase 1 stays safe and reviewable."
    },
    ux: {
      title: "UX Agent",
      artifact: "SPEC.md (Canonical Source)",
      summary: "Unified 5+ heterogeneous source docs into one shared SPEC.md with Carbon 2-panel investigation flows, risk annotations, and HITL approval gates.",
      guardrail: "Single source of truth—cut requirements alignment from 6–8 weeks to days."
    },
    architect: {
      title: "Architect Agent",
      artifact: "User Stories & AC",
      summary: "Evaluated APIs, CLI workflows, MCP read-only boundaries, and telemetry dependencies to produce 6 epics, 13 user stories, and 9 build-ready stories.",
      guardrail: "Maps every acceptance criterion directly back to SPEC.md decisions."
    },
    developer: {
      title: "Developer Agent",
      artifact: "Code & Tests",
      summary: "Executes bounded implementation tasks with explicit developer guardrails, producing verifiable code, tests, and audit outputs.",
      guardrail: "Feeds implementation learnings back into the append-only Decision Log."
    },
    log: {
      title: "Decision Log (Append-Only)",
      artifact: "Regenerates SPEC.md",
      summary: "Captures every review cycle decision (14 cycles across 9 weeks) without overwriting history, regenerating SPEC.md cleanly with zero requirement collisions.",
      guardrail: "Preserves full traceability from customer quote to shipped code."
    }
  };

  let activeId = "ux";
  let traceTimer = null;

  function renderIcon(id) {
    if (id === "analyst") {
      return `<svg viewBox="0 0 28 28" aria-hidden="true"><circle cx="11" cy="10" r="4"/><path d="M4 23c1-4 4-6 7-6s6 2 7 6"/><circle cx="20" cy="16" r="3.5"/><path d="M22.5 18.5L25.5 21.5"/></svg>`;
    }
    if (id === "pm") {
      return `<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M7 8h10M7 14h10M7 20h6"/><path d="M19 8l2 2 3-4"/><circle cx="21" cy="18" r="3"/></svg>`;
    }
    if (id === "ux") {
      return `<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="4" y="5" width="20" height="18" rx="2"/><path d="M4 10h20M11 10v13M14 14h7M14 18h5"/></svg>`;
    }
    if (id === "architect") {
      return `<svg viewBox="0 0 28 28" aria-hidden="true"><rect x="10" y="4" width="8" height="5" rx="1"/><rect x="3" y="18" width="6" height="5" rx="1"/><rect x="11" y="18" width="6" height="5" rx="1"/><rect x="19" y="18" width="6" height="5" rx="1"/><path d="M14 9v5M6 18v-4h16v4"/></svg>`;
    }
    return `<svg viewBox="0 0 28 28" aria-hidden="true"><path d="M10 9l-5 5 5 5M18 9l5 5-5 5M15.5 7l-3 14"/></svg>`;
  }

  function render() {
    const info = agentDetails[activeId];
    host.innerHTML = `
      <div class="bmad-stage">
        <div class="bmad-pipeline-label">BMAD WORKFLOW PIPELINE</div>

        <div class="bmad-row">
          ${data.agents
            .map(
              (agent, idx) => `
              <button
                type="button"
                class="bmad-node ${activeId === agent.id ? "is-active" : ""}"
                data-bmad-id="${esc(agent.id)}"
                style="--node-tint: ${esc(agent.accent)}"
                aria-pressed="${activeId === agent.id}"
              >
                <span class="bmad-node-bar"><i></i><i></i><i></i></span>
                <span class="bmad-node-icon">${renderIcon(agent.id)}</span>
                <span class="bmad-node-name">${esc(agent.name)}</span>
                <span class="bmad-node-role">${esc(agent.role)}</span>
              </button>
              <div class="bmad-connector ${idx === 2 ? "is-spec" : ""}" aria-hidden="true">
                <span class="bmad-line"><i class="bmad-pulse" style="animation-delay:${(idx * 0.55).toFixed(2)}s"></i></span>
                <span class="bmad-artifact ${agent.highlightArtifact ? "is-highlight" : ""}">${esc(agent.artifact)}</span>
              </div>
            `
            )
            .join("")}
        </div>

        <div class="bmad-feedback">
          <div class="bmad-fb-line bmad-fb-left" aria-hidden="true">
            <span class="bmad-fb-dash"></span>
            <span class="bmad-fb-label">Regenerates updated specification ↑</span>
          </div>
          <button
            type="button"
            class="bmad-log ${activeId === "log" ? "is-active" : ""}"
            data-bmad-id="log"
            aria-pressed="${activeId === "log"}"
          >
            <span class="bmad-log-cyl" aria-hidden="true"></span>
            <span>
              <strong>${esc(data.feedbackLog.name)}</strong>
              <small>${esc(data.feedbackLog.note)}</small>
            </span>
          </button>
          <div class="bmad-fb-line bmad-fb-right" aria-hidden="true">
            <span class="bmad-fb-dash"></span>
            <span class="bmad-fb-label">← Decisions &amp; review updates</span>
          </div>
        </div>
      </div>

      <div class="bmad-inspector" aria-live="polite">
        <div class="bmad-inspector-meta">
          <span class="bmad-chip">${esc(info.title)}</span>
          <span class="bmad-chip bmad-chip-sage">Output: ${esc(info.artifact)}</span>
          <button type="button" class="bmad-trace-btn" id="bmad-trace-btn">
            ${traceTimer ? "Stop trace" : "▶ Trace flow"}
          </button>
        </div>
        <p class="bmad-inspector-summary">${esc(info.summary)}</p>
        <p class="bmad-inspector-guard"><strong>Guardrail:</strong> ${esc(info.guardrail)}</p>
      </div>
    `;

    host.querySelectorAll("[data-bmad-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopTrace();
        activeId = btn.dataset.bmadId;
        render();
      });
    });

    const traceBtn = host.querySelector("#bmad-trace-btn");
    if (traceBtn) {
      traceBtn.addEventListener("click", () => {
        if (traceTimer) {
          stopTrace();
          render();
        } else {
          startTrace();
        }
      });
    }
  }

  function stopTrace() {
    if (traceTimer) {
      clearInterval(traceTimer);
      traceTimer = null;
    }
  }

  function startTrace() {
    const order = ["analyst", "pm", "ux", "architect", "developer", "log"];
    let idx = 0;
    activeId = order[0];
    render();
    traceTimer = setInterval(() => {
      idx = (idx + 1) % order.length;
      activeId = order[idx];
      render();
    }, 1800);
  }

  render();
})();
