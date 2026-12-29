/* ==========================================================================
   COMMAND PALETTE (Cmd+K / Ctrl+K) — Linear / Rauno-inspired Quick Jump
   - Triggered by Cmd+K / Ctrl+K or the [data-cmdk-open] button in the nav
   - Instant search across sections, all 5 case studies, and quick actions
   - Keyboard navigable (ArrowUp/Down, Enter, Escape), calm & snappy (180ms)
   ========================================================================== */

(function () {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  const items = [
    // Quick Actions
    { group: "Actions", label: "Copy email address", hint: data.profile.email, run: () => copyEmail() },
    { group: "Actions", label: "Open printable résumé", hint: "resume.html", run: () => (window.location.href = "resume.html") },
    { group: "Actions", label: "Visit LinkedIn profile", hint: "External", run: () => window.open(data.profile.linkedin, "_blank", "noopener") },
    { group: "Actions", label: "View Credly badges (18)", hint: "External", run: () => window.open(data.profile.credly, "_blank", "noopener") },
    { group: "Actions", label: "Read Medium blog", hint: "External", run: () => window.open(data.profile.medium, "_blank", "noopener") },
    // Case Studies
    ...data.caseStudies.map((cs) => ({
      group: "Case studies",
      label: `${cs.index} ${cs.shortTitle}`,
      hint: cs.output,
      run: () => {
        window.location.hash = `#case-study/${cs.slug}`;
        if (window.CaseReader?.handleRoute) window.CaseReader.handleRoute();
      }
    })),
    // Sections
    { group: "Jump to", label: "Top / Hero", hint: "#hello", run: () => jumpSection("#hello") },
    { group: "Jump to", label: "About me", hint: "#about", run: () => jumpSection("#about") },
    { group: "Jump to", label: "The spec sheet", hint: "#background", run: () => jumpSection("#background") },
    { group: "Jump to", label: "BMAD Multi-Agent Workflow", hint: "#bmad", run: () => jumpSection("#bmad") },
    { group: "Jump to", label: "Selected works", hint: "#works", run: () => jumpSection("#works") },
    { group: "Jump to", label: "Achievements & Credly", hint: "#achievements", run: () => jumpSection("#achievements") },
    { group: "Jump to", label: "Blogs", hint: "#writing", run: () => jumpSection("#writing") },
    { group: "Jump to", label: "Contact", hint: "#contact", run: () => jumpSection("#contact") }
  ];

  function copyEmail() {
    navigator.clipboard?.writeText(data.profile.email);
    showToast(`Copied ${data.profile.email}`);
  }

  function showToast(msg) {
    let t = document.querySelector(".cmdk-toast");
    if (!t) {
      t = document.createElement("div");
      t.className = "cmdk-toast";
      t.setAttribute("role", "status");
      t.setAttribute("aria-live", "polite");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("is-show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("is-show"), 2000);
  }

  function jumpSection(hash) {
    const reader = document.getElementById("case-study-view");
    if (reader && !reader.hidden && window.CaseReader) {
      history.pushState(null, "", hash);
      window.CaseReader.handleRoute();
      return;
    }
    const target = document.querySelector(hash);
    if (target) {
      if (window.SmoothScroll?.scrollTo) {
        window.SmoothScroll.scrollTo(target, { offset: -12 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
      history.replaceState(null, "", hash);
    }
  }

  // Build DOM once
  const overlay = document.createElement("div");
  overlay.className = "cmdk-overlay";
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="cmdk-dialog" role="dialog" aria-modal="true" aria-label="Quick navigation command menu">
      <div class="cmdk-input-row">
        <input type="text" class="cmdk-input" placeholder="Search case studies, sections, or actions…" aria-label="Search commands" autocomplete="off" spellcheck="false">
        <kbd class="cmdk-esc">Esc</kbd>
      </div>
      <div class="cmdk-list" role="listbox"></div>
      <div class="cmdk-foot">
        <span><kbd>↑</kbd> <kbd>↓</kbd> navigate</span>
        <span><kbd>↵</kbd> select</span>
        <span><kbd>Esc</kbd> close</span>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const input = overlay.querySelector(".cmdk-input");
  const listEl = overlay.querySelector(".cmdk-list");
  let filtered = items.slice();
  let activeIdx = 0;
  let lastFocus = null;

  function renderList() {
    if (!filtered.length) {
      listEl.innerHTML = `<p class="cmdk-empty">No matching commands found.</p>`;
      return;
    }
    let lastGroup = "";
    listEl.innerHTML = filtered
      .map((it, idx) => {
        const heading =
          it.group !== lastGroup
            ? `<div class="cmdk-group">${esc(it.group)}</div>`
            : "";
        lastGroup = it.group;
        return `${heading}<button type="button" class="cmdk-item ${idx === activeIdx ? "is-selected" : ""}" role="option" aria-selected="${idx === activeIdx}" data-idx="${idx}">
          <span class="cmdk-label">${esc(it.label)}</span>
          <span class="cmdk-hint">${esc(it.hint)}</span>
        </button>`;
      })
      .join("");

    listEl.querySelectorAll(".cmdk-item").forEach((btn) => {
      btn.addEventListener("pointerenter", () => {
        activeIdx = Number(btn.dataset.idx);
        listEl.querySelectorAll(".cmdk-item").forEach((b, i) => {
          b.classList.toggle("is-selected", i === activeIdx);
          b.setAttribute("aria-selected", String(i === activeIdx));
        });
      });
      btn.addEventListener("click", () => runAt(Number(btn.dataset.idx)));
    });
  }

  function runAt(idx) {
    const it = filtered[idx];
    if (!it) return;
    close();
    it.run();
  }

  function open() {
    if (!overlay.hidden) return;
    lastFocus = document.activeElement;
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add("is-open"));
    input.value = "";
    filtered = items.slice();
    activeIdx = 0;
    renderList();
    input.focus();
  }

  function close() {
    if (overlay.hidden) return;
    overlay.classList.remove("is-open");
    setTimeout(() => {
      overlay.hidden = true;
      lastFocus?.focus?.({ preventScroll: true });
    }, 160);
  }

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    filtered = q
      ? items.filter(
          (it) =>
            it.label.toLowerCase().includes(q) ||
            it.group.toLowerCase().includes(q) ||
            it.hint.toLowerCase().includes(q)
        )
      : items.slice();
    activeIdx = 0;
    renderList();
  });

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (overlay.hidden) open();
      else close();
      return;
    }
    if (overlay.hidden) return;
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!filtered.length) return;
      activeIdx = (activeIdx + 1) % filtered.length;
      renderList();
      listEl.querySelector(".cmdk-item.is-selected")?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (!filtered.length) return;
      activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
      renderList();
      listEl.querySelector(".cmdk-item.is-selected")?.scrollIntoView({ block: "nearest" });
    } else if (e.key === "Enter") {
      e.preventDefault();
      runAt(activeIdx);
    }
  });

  document.querySelectorAll("[data-cmdk-open]").forEach((btn) => {
    btn.addEventListener("click", open);
  });

  window.CommandPalette = { open, close };
})();
