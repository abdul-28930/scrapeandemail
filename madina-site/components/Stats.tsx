"use client";
import { useEffect, useRef } from "react";
import { stats } from "@/lib/site";

function fmt(n: number, decimals: number, suffix: string) {
  return (decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString("en-IN")) + suffix;
}

function Counter({ value, decimals = 0, suffix }: { value: number; decimals?: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.textContent = fmt(0, decimals, suffix);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - t0) / 1200, 1);
        el.textContent = fmt(value * (1 - Math.pow(1 - p, 3)), decimals, suffix);
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value, decimals, suffix]);
  return <span ref={ref} dir="ltr">{fmt(value, decimals, suffix)}</span>;
}

export default function Stats({ labels, ariaLabel }: { labels: string[]; ariaLabel: string }) {
  return (
    <section className="stats" aria-label={ariaLabel}>
      <div className="wrap stats-grid">
        {stats.map((s, i) => (
          <div key={i} className="stat">
            <b><Counter value={s.value} decimals={s.decimals} suffix={s.suffix} /></b>
            <span>{labels[i]}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
