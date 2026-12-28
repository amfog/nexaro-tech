"use client";

import { useEffect, useRef } from "react";

/**
 * The quiet background behind every page. 28 Dec 2026, owner: "white and gold": the same slow network and the N of the logo as the
 * night look of 26 Dec, now fine gold lines on white paper, without the coloured light. 24 pictures a second, nothing is drawn when
 * the tab is hidden, one still picture for people who ask for reduced motion.
 */
type Node = { x: number; y: number; a: number; p: number; v: number; r: number; open: boolean };

export default function NightBg() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const g = canvas?.getContext("2d");
    if (!canvas || !g) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let W = 0, H = 0, nodes: Node[] = [], raf = 0, last = 0;
    const t0 = performance.now();
    let s = 77;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;

    const size = () => {
      const w = window.innerWidth, h = window.innerHeight;
      if (w === W && Math.abs(h - H) < 140) return; // the address bar of a phone comes and goes
      W = w; H = h;
      const d = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(W * d); canvas.height = Math.round(H * d);
      g.setTransform(d, 0, 0, d, 0, 0);
      s = 77;
      nodes = Array.from({ length: Math.min(44, Math.round((W * H) / 26000)) }, () => ({ x: rnd() * W, y: rnd() * H, a: 18 + rnd() * 34, p: rnd() * 6.28, v: 0.1 + rnd() * 0.16, r: 1.4 + rnd() * 2.2, open: rnd() < 0.2 }));
    };

    const theN = (x: number, y: number, r: number, turn: number) => {
      const P = [[-1, 1], [-1, -1], [1, 1], [1, -1]].map(([a, b]) => { const k = 1 / (1 + a * Math.sin(turn) * 0.28); return [x + a * Math.cos(turn) * r * 0.72 * k, y + b * r * k, k]; });
      const c = g.createLinearGradient(x - r, 0, x + r, 0);
      c.addColorStop(0, "#D3A53F"); c.addColorStop(1, "#9A7016");
      g.strokeStyle = c; g.fillStyle = c; g.lineCap = "round"; g.lineWidth = r * 0.12;
      g.beginPath(); g.moveTo(P[0][0], P[0][1]); P.slice(1).forEach((p) => g.lineTo(p[0], p[1])); g.stroke();
      P.forEach((p, i) => { if (!i) return; g.beginPath(); g.arc(p[0], p[1], r * 0.17 * p[2], 0, 7); g.fill(); });
    };

    const draw = (t: number) => {
      g.clearRect(0, 0, W, H);
      g.save(); g.globalAlpha = 0.09; theN(W * (W > 900 ? 0.86 : 0.5), H * 0.62, Math.min(W * 0.42, H * 0.34), Math.sin(t * 0.16) * 0.75); g.restore();
      const P = nodes.map((n) => [n.x + n.a * Math.sin(t * n.v + n.p), n.y + n.a * Math.cos(t * n.v * 0.8 + n.p)]);
      g.lineWidth = 1;
      for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
        const d = Math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]);
        if (d < 150) { g.strokeStyle = `rgba(176,133,30,${((1 - d / 150) * 0.22).toFixed(3)})`; g.beginPath(); g.moveTo(P[i][0], P[i][1]); g.lineTo(P[j][0], P[j][1]); g.stroke(); }
      }
      nodes.forEach((n, i) => { g.beginPath(); g.arc(P[i][0], P[i][1], n.r, 0, 7); if (n.open) { g.strokeStyle = "rgba(204,156,53,.55)"; g.stroke(); } else { g.fillStyle = "rgba(176,133,30,.45)"; g.fill(); } });
    };

    const loop = (now: number) => { raf = requestAnimationFrame(loop); if (now - last < 41) return; last = now; draw((now - t0) / 1000 + 3); };
    const start = () => { cancelAnimationFrame(raf); if (still.matches) draw(3); else if (!document.hidden) raf = requestAnimationFrame(loop); };
    const onSize = () => { size(); if (still.matches) draw(3); };
    size(); start();
    window.addEventListener("resize", onSize);
    document.addEventListener("visibilitychange", start);
    still.addEventListener("change", start);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", onSize); document.removeEventListener("visibilitychange", start); still.removeEventListener("change", start); };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 h-full w-full" />;
}
