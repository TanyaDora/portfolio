"use client";

import { useEffect, useRef, useState } from "react";

export default function FancyCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    // Enable only for fine pointers (mouse/trackpad), not touch
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let dotX = targetX;
    let dotY = targetY;
    let ringX = targetX;
    let ringY = targetY;

    let hovering = false;
    let down = false;

    const root = document.documentElement;

    const setBgOffset = (x: number, y: number) => {
      // Convert mouse position into small px offsets (parallax)
      // Range roughly: [-14px .. +14px]
      const nx = (x / window.innerWidth - 0.5) * 2;
      const ny = (y / window.innerHeight - 0.5) * 2;
      const ox = Math.max(-14, Math.min(14, nx * 14));
      const oy = Math.max(-14, Math.min(14, ny * 14));

      root.style.setProperty("--bgx", `${ox}px`);
      root.style.setProperty("--bgy", `${oy}px`);
    };

    setBgOffset(targetX, targetY);

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setBgOffset(targetX, targetY);
    };

    const onDown = () => {
      down = true;
      if (ringRef.current) ringRef.current.dataset.down = "true";
    };

    const onUp = () => {
      down = false;
      if (ringRef.current) ringRef.current.dataset.down = "false";
    };

    const isInteractive = (el: Element | null) => {
      if (!el) return false;
      return Boolean(
        (el as HTMLElement).closest(
          'a,button,[role="button"],input,select,textarea,label'
        )
      );
    };

    const onOver = (e: MouseEvent) => {
      const el = e.target as Element | null;
      const nowHover = isInteractive(el);
      if (nowHover !== hovering) {
        hovering = nowHover;
        if (ringRef.current) ringRef.current.dataset.hover = nowHover ? "true" : "false";
        if (dotRef.current) dotRef.current.dataset.hover = nowHover ? "true" : "false";
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("mouseover", onOver, { passive: true });

    let raf = 0;
    const tick = () => {
      // Dot follows faster
      dotX += (targetX - dotX) * 0.35;
      dotY += (targetY - dotY) * 0.35;

      // Ring follows slower (gives “fancy” feel)
      ringX += (targetX - ringX) * 0.15;
      ringY += (targetY - ringY) * 0.15;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mouseover", onOver);
      root.style.removeProperty("--bgx");
      root.style.removeProperty("--bgy");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div ref={ringRef} className="cursor-ring" data-hover="false" data-down="false" />
      <div ref={dotRef} className="cursor-dot" data-hover="false" />
    </>
  );
}