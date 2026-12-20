"use client";
import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/site";

function Counter({ value, decimals = 0, suffix }: { value: number; decimals?: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min((t - t0) / 1400, 1);
        setN(value * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return <span ref={ref}>{decimals ? n.toFixed(decimals) : Math.round(n).toLocaleString("en-IN")}{suffix}</span>;
}

export default function Stats() {
  return (
    <section className="stats" aria-label="Clinic highlights">
      <div className="wrap stats-grid">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <b><Counter value={s.value} decimals={s.decimals} suffix={s.suffix} /></b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
