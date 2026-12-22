"use client";
import { useEffect } from "react";

// Cursor spotlight on glass surfaces + gentle 3D tilt on cards (pointer devices only).
export default function Fx() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover)").matches) return;
    const sel = ".card,.tile,.faq,.founder,.formcard,.stats-grid,.glass-panel,.mesh-panel,.tilt-card";
    let raf = 0;
    const move = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(sel);
      if (!el) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left, y = e.clientY - r.top;
        el.style.setProperty("--mx", `${x}px`);
        el.style.setProperty("--my", `${y}px`);
        if (el.matches(".card,.tile")) {
          el.style.setProperty("--rx", `${((y / r.height) - 0.5) * -5}deg`);
          el.style.setProperty("--ry", `${((x / r.width) - 0.5) * 5}deg`);
        }
      });
    };
    const leave = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(".card,.tile");
      if (el) { el.style.setProperty("--rx", "0deg"); el.style.setProperty("--ry", "0deg"); }
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave, { passive: true });
    return () => { document.removeEventListener("pointermove", move); document.removeEventListener("pointerout", leave); };
  }, []);
  return null;
}
