/* ==========================================================================
   PARTICLE DISPERSION — Exact Jiya Selected Works Hover Physics
   On pointerenter of a .work-card:
   - Rasterizes the monochrome illustration onto an offscreen canvas
   - Samples visible dark/ink pixels into Float32Array / Uint32Array buffers
   - Bursts particles outward away from the pointer
   - Per RAF frame: spring pull home (0.05 * dt), pointer repulsion (95*dpr),
     damping (0.9^dt); stops RAF and swaps back to crisp DOM <img> when settled
   - Automatically disabled under prefers-reduced-motion: reduce
   ========================================================================== */

(function () {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;

  function initCard(card) {
    const stage = card.querySelector(".work-media");
    const img = stage?.querySelector("img");
    const canvas = stage?.querySelector("canvas.work-particles");
    if (!stage || !img || !canvas) return;

    const ctx = canvas.getContext("2d");
    let particles = null;
    let rafId = null;
    let inside = false;
    let ptrX = 0;
    let ptrY = 0;
    let lastT = 0;
    let dpr = Math.min(2, window.devicePixelRatio || 1);
    const PAD = 32;

    function buildParticles() {
      if (!img.complete || !img.naturalWidth) return false;
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return false;

      dpr = Math.min(2, window.devicePixelRatio || 1);
      const cw = Math.round((rect.width + PAD * 2) * dpr);
      const ch = Math.round((rect.height + PAD * 2) * dpr);
      canvas.width = cw;
      canvas.height = ch;

      const off = document.createElement("canvas");
      off.width = cw;
      off.height = ch;
      const octx = off.getContext("2d");

      // Draw image centered inside padded offscreen canvas using object-fit: contain math
      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale = Math.min((rect.width * 0.86) / iw, (rect.height * 0.86) / ih);
      const dw = iw * scale * dpr;
      const dh = ih * scale * dpr;
      const dx = (cw - dw) / 2;
      const dy = (ch - dh) / 2;
      octx.drawImage(img, dx, dy, dw, dh);

      const data = octx.getImageData(0, 0, cw, ch).data;
      const step = Math.max(3, Math.round(3.2 * dpr));
      const xs = [];
      const ys = [];
      const rs = [];
      const gs = [];
      const bs = [];

      for (let y = 0; y < ch; y += step) {
        for (let x = 0; x < cw; x += step) {
          const i = (y * cw + x) * 4;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const a = data[i + 3];
          // Keep dark ink stipple pixels (ignore pure white background)
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          if (a >= 100 && lum < 215) {
            xs.push(x);
            ys.push(y);
            rs.push(r);
            gs.push(g);
            bs.push(b);
          }
        }
      }

      const n = xs.length;
      if (!n) return false;

      particles = {
        n,
        hx: new Float32Array(xs),
        hy: new Float32Array(ys),
        x: new Float32Array(xs),
        y: new Float32Array(ys),
        vx: new Float32Array(n),
        vy: new Float32Array(n),
        r: new Uint8Array(rs),
        g: new Uint8Array(gs),
        b: new Uint8Array(bs),
        size: Math.max(1.6, step * 0.78),
        halfDiag: Math.hypot(cw, ch) * 0.5
      };
      return true;
    }

    function burst(clientX, clientY) {
      if (!particles) return;
      const rect = stage.getBoundingClientRect();
      const bx = (clientX - rect.left + PAD) * dpr;
      const by = (clientY - rect.top + PAD) * dpr;
      const { n, x, y, vx, vy, halfDiag } = particles;
      for (let i = 0; i < n; i++) {
        const dx = x[i] - bx;
        const dy = y[i] - by;
        const dist = Math.hypot(dx, dy) || 1;
        const angle = Math.atan2(dy, dx) + (Math.random() - 0.5) * 1.1;
        const speed = (4.5 + Math.random() * 19) * dpr * (1.1 - 0.65 * Math.min(1, dist / halfDiag));
        vx[i] += Math.cos(angle) * speed;
        vy[i] += Math.sin(angle) * speed - 3.2 * Math.random() * dpr;
      }
    }

    function stepFrame(now) {
      if (!particles) {
        rafId = null;
        return;
      }
      const dt = lastT ? Math.min(2.2, (now - lastT) / 16.667) : 1;
      lastT = now;

      const { n, hx, hy, x, y, vx, vy, r, g, b, size } = particles;
      const R = 88 * dpr;
      const damp = Math.pow(0.89, dt);
      let maxDisp = 0;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < n; i++) {
        // Spring pull toward home
        vx[i] += (hx[i] - x[i]) * 0.055 * dt;
        vy[i] += (hy[i] - y[i]) * 0.055 * dt;

        // Pointer repulsion
        if (inside) {
          const dx = x[i] - ptrX;
          const dy = y[i] - ptrY;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.1 && dist < R) {
            const f = Math.pow(1 - dist / R, 2) * 3.1 * dpr * dt;
            vx[i] += (dx / dist) * f;
            vy[i] += (dy / dist) * f;
          }
        }

        vx[i] *= damp;
        vy[i] *= damp;
        x[i] += vx[i] * dt;
        y[i] += vy[i] * dt;

        const disp = Math.abs(x[i] - hx[i]) + Math.abs(y[i] - hy[i]) + Math.abs(vx[i]) + Math.abs(vy[i]);
        if (disp > maxDisp) maxDisp = disp;

        ctx.fillStyle = `rgb(${r[i]},${g[i]},${b[i]})`;
        ctx.fillRect(x[i] - size * 0.5, y[i] - size * 0.5, size, size);
      }

      if (!inside && maxDisp < 0.85 * dpr) {
        stage.classList.remove("is-particles");
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        rafId = null;
        lastT = 0;
        return;
      }

      rafId = requestAnimationFrame(stepFrame);
    }

    function updatePtr(e) {
      const rect = stage.getBoundingClientRect();
      ptrX = (e.clientX - rect.left + PAD) * dpr;
      ptrY = (e.clientY - rect.top + PAD) * dpr;
    }

    card.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse") return;
      inside = true;
      updatePtr(e);
      if (!particles && !buildParticles()) return;
      stage.classList.add("is-particles");
      burst(e.clientX, e.clientY);
      lastT = 0;
      if (rafId === null) rafId = requestAnimationFrame(stepFrame);
    });

    card.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      updatePtr(e);
    });

    card.addEventListener("pointerleave", () => {
      inside = false;
    });
  }

  window.WorkParticles = {
    initAll(root = document) {
      root.querySelectorAll(".work-card").forEach(initCard);
    }
  };
})();
