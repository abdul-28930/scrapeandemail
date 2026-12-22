"use client";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

// One calm reveal: opacity + translate only. Delay is capped so nothing ever feels stuck.
export default function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("in"); io.disconnect(); } },
      { threshold: 0.01, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const style = { "--d": `${Math.min(delay, 200)}ms` } as CSSProperties;
  return <div ref={ref} className={`reveal ${className}`} style={style}>{children}</div>;
}
