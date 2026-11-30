/* Animated background for the CertiChain pages.
   Small "blocks" drift slowly and link to their neighbours; now and then a
   gold pulse travels along a link, like a record being confirmed on the chain.
   Draws into every <canvas data-chain-bg>. Stops when the tab is hidden and
   stays still for people who ask for reduced motion. */
(function () {
  const reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function start(canvas) {
    const ctx = canvas.getContext("2d");
    const LINK = 150;            // max distance for a link, in CSS px
    let w = 0, h = 0, dpr = 1, nodes = [], pulses = [], raf = 0, last = 0;

    function size() {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.max(18, Math.min(70, Math.round((w * h) / 14000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18,
        s: 3 + Math.random() * 3.5, a: Math.random() * Math.PI
      }));
      pulses = [];
    }

    function links() {
      const out = [];
      for (let i = 0; i < nodes.length; i++)
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
          const d = Math.hypot(dx, dy);
          if (d < LINK) out.push([i, j, d]);
        }
      return out;
    }

    function draw(t) {
      const dt = Math.min(48, t - (last || t)); last = t;
      ctx.clearRect(0, 0, w, h);
      if (!reduce) nodes.forEach(n => {
        n.x += n.vx * dt * 0.06; n.y += n.vy * dt * 0.06; n.a += 0.00016 * dt;
        if (n.x < -20) n.x = w + 20; if (n.x > w + 20) n.x = -20;
        if (n.y < -20) n.y = h + 20; if (n.y > h + 20) n.y = -20;
      });
      const ls = links();
      ctx.lineWidth = 1;
      ls.forEach(([i, j, d]) => {
        ctx.strokeStyle = `rgba(160,184,255,${0.22 * (1 - d / LINK)})`;
        ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
      });
      nodes.forEach(n => {
        ctx.save(); ctx.translate(n.x, n.y); ctx.rotate(n.a);
        ctx.fillStyle = "rgba(190,206,255,.55)";
        ctx.fillRect(-n.s / 2, -n.s / 2, n.s, n.s);
        ctx.restore();
      });
      if (!reduce && ls.length && Math.random() < 0.025 && pulses.length < 6) {
        const [i, j] = ls[Math.floor(Math.random() * ls.length)];
        pulses.push({ i, j, p: 0 });
      }
      pulses = pulses.filter(pu => {
        pu.p += dt / 900;
        const a = nodes[pu.i], b = nodes[pu.j];
        const x = a.x + (b.x - a.x) * pu.p, y = a.y + (b.y - a.y) * pu.p;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 10);
        g.addColorStop(0, "rgba(232,197,110,.95)"); g.addColorStop(1, "rgba(232,197,110,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill();
        if (pu.p >= 1) {           // the block that receives the pulse lights up briefly
          ctx.fillStyle = "rgba(232,197,110,.9)"; ctx.fillRect(b.x - 4, b.y - 4, 8, 8);
        }
        return pu.p < 1;
      });
      if (!reduce) raf = requestAnimationFrame(draw);
    }

    size();
    draw(performance.now());
    let resizeTimer;
    window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(() => { size(); if (reduce) draw(0); }, 150); });
    document.addEventListener("visibilitychange", () => {
      if (reduce) return;
      if (document.hidden) cancelAnimationFrame(raf); else { last = 0; raf = requestAnimationFrame(draw); }
    });
  }

  function init() { document.querySelectorAll("canvas[data-chain-bg]").forEach(start); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
