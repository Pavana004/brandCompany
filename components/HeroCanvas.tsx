"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/**
 * Interactive hero background: a dot field that ripples ambiently and is pushed away,
 * and lit in cyan, by the pointer. Draws once (static) for reduced-motion visitors and
 * pauses when scrolled out of view.
 */
export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const GAP = 38;
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = true;
    const p = { x: -9999, y: -9999, tx: -9999, ty: -9999 };

    const draw = (t: number) => {
      ctx.clearRect(0, 0, w, h);
      p.x += (p.tx - p.x) * 0.14;
      p.y += (p.ty - p.y) * 0.14;
      const cols = Math.ceil(w / GAP) + 1;
      const rows = Math.ceil(h / GAP) + 1;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const bx = i * GAP;
          const by = j * GAP;
          const dx = bx - p.x;
          const dy = by - p.y;
          const d = Math.hypot(dx, dy);
          const influence = Math.max(0, 1 - d / 240);
          const angle = Math.atan2(dy, dx);
          const push = influence * influence * 22;
          const x = bx + Math.cos(angle) * push;
          const y = by + Math.sin(angle) * push;
          const wave = reduce ? 0.5 : Math.sin(t / 1400 + i * 0.32 + j * 0.27) * 0.5 + 0.5;
          const alpha = 0.1 + wave * 0.1 + influence * 0.75;
          const radius = 1 + influence * 2.2;
          ctx.fillStyle = influence > 0.45 ? `rgba(0,217,255,${alpha})` : `rgba(200,155,60,${alpha})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      p.tx = e.clientX - rect.left;
      p.ty = e.clientY - rect.top;
    };

    resize();
    window.addEventListener("resize", resize);

    let observer: IntersectionObserver | undefined;
    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      observer.observe(canvas);
      const loop = (t: number) => {
        if (visible) draw(t);
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduce]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
      style={{
        WebkitMaskImage: "radial-gradient(ellipse 80% 75% at 60% 45%, #000 25%, transparent 80%)",
        maskImage: "radial-gradient(ellipse 80% 75% at 60% 45%, #000 25%, transparent 80%)",
      }}
    />
  );
}
