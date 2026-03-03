"use client";

import { useEffect, useRef } from "react";

type Pt = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number; // unique color drift per particle
};

export default function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
    const points: Pt[] = [];
    let raf = 0;

    const mouse = {
      x: -9999,
      y: -9999,
      active: false,
      // for velocity
      lastX: 0,
      lastY: 0,
      lastT: 0,
      speed: 0, // px/ms
      speedSmooth: 0,
    };

    const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

    const resize = () => {
      dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
      const { innerWidth: w, innerHeight: h } = window;

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      points.length = 0;

      // Density knob: smaller denominator => more particles
      const count = Math.max(80, Math.min(180, Math.floor((w * h) / 13000)));

      for (let i = 0; i < count; i++) {
        points.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          r: 1.0 + Math.random() * 1.8,
          phase: Math.random() * Math.PI * 2,
        });
      }
    };

    const updateMouseSpeed = (x: number, y: number) => {
      const t = performance.now();
      if (mouse.lastT) {
        const dt = t - mouse.lastT; // ms
        if (dt > 0) {
          const dx = x - mouse.lastX;
          const dy = y - mouse.lastY;
          const dist = Math.hypot(dx, dy);
          mouse.speed = dist / dt; // px/ms
          // Smooth it to avoid jittery mode switching
          mouse.speedSmooth = mouse.speedSmooth * 0.85 + mouse.speed * 0.15;
        }
      } else {
        mouse.speedSmooth = 0;
      }
      mouse.lastX = x;
      mouse.lastY = y;
      mouse.lastT = t;
    };

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      updateMouseSpeed(mouse.x, mouse.y);
    };

    const onLeave = () => {
      mouse.active = false;
      mouse.x = -9999;
      mouse.y = -9999;
      mouse.lastT = 0;
      mouse.speedSmooth = 0;
    };

    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      if (!t) return;
      mouse.x = t.clientX;
      mouse.y = t.clientY;
      mouse.active = true;
      updateMouseSpeed(mouse.x, mouse.y);
    };

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("touchend", onLeave);

    resize();

    const step = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      const rootStyle = getComputedStyle(document.documentElement);
      const isDark = document.documentElement.classList.contains("dark");

      // Color drift baseline (kept subtle)
      const t = performance.now() * 0.00012; // slow
      const baseHue = isDark ? 215 : 225; // cool slate/indigo baseline
      const hueSwing = 28; // subtle range

      ctx.clearRect(0, 0, w, h);

      // Tuning knobs
      const linkDist = 125; // increase for more lines
      const interactionRadius = 170;

      // Speed-based mode:
      // - slow => attract
      // - fast => repel
      // speedSmooth is px/ms; typical mouse movement might be 0.2–1.5 px/ms
      const repelThreshold = 0.75; // higher => harder to trigger repel
      const mode = mouse.active && mouse.speedSmooth > repelThreshold ? "repel" : "attract";

      // Force strengths (kept classy)
      const attractStrength = 0.020;
      const repelStrength = 0.060;

      // Move points
      for (const p of points) {
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.hypot(dx, dy);

          if (dist > 0 && dist < interactionRadius) {
            const falloff = 1 - dist / interactionRadius;

            if (mode === "attract") {
              // Pull gently toward cursor
              const f = falloff * attractStrength;
              p.vx += (dx / dist) * f;
              p.vy += (dy / dist) * f;
            } else {
              // Push away strongly when cursor moves fast
              const f = falloff * repelStrength;
              p.vx -= (dx / dist) * f;
              p.vy -= (dy / dist) * f;
            }
          }
        }

        // Drift
        p.x += p.vx;
        p.y += p.vy;

        // Damping (calm)
        p.vx *= 0.985;
        p.vy *= 0.985;

        // Wrap edges
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;
      }

      // Draw links (color-shifted, very subtle)
      ctx.lineWidth = 1;
      for (let i = 0; i < points.length; i++) {
        for (let j = i + 1; j < points.length; j++) {
          const a = points[i];
          const b = points[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);

          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * (isDark ? 0.18 : 0.14);

            // link hue drifts with time; slight particle influence
            const hue =
              baseHue +
              Math.sin(t + (a.phase + b.phase) * 0.5) * hueSwing * 0.35;

            ctx.strokeStyle = `hsla(${hue}, 55%, ${isDark ? 72 : 42}%, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw particles (slightly brighter than links)
      for (const p of points) {
        const hue = baseHue + Math.sin(t + p.phase) * hueSwing;
        const alpha = isDark ? 0.55 : 0.42;

        ctx.fillStyle = `hsla(${hue}, 60%, ${isDark ? 78 : 38}%, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("touchend", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className="interactive-bg" />;
}