// Decorative misty botanical scene (pure SVG) — swap for a real photo via .hero-photo if desired.
function rnd(seed: number) { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); }

export default function Botanical({ seed = 7, density = 1 }: { seed?: number; density?: number }) {
  const r = rnd(seed);
  const leaves = Array.from({ length: Math.round(46 * density) }, (_, i) => {
    const x = r() * 1200, y = 380 + r() * 360, rot = -70 + r() * 140, s = 0.7 + r() * 1.7;
    const tone = ["#0b3d33", "#0f5a47", "#157a5e", "#1f9a78", "#0a2e24"][Math.floor(r() * 5)];
    const blur = r() > 0.7 ? 3.5 : 0;
    return { i, x, y, rot, s, tone, o: 0.55 + r() * 0.4, blur };
  });
  const flowers = Array.from({ length: Math.round(16 * density) }, (_, i) => ({
    i, x: 40 + r() * 1120, y: 300 + r() * 380, s: 0.7 + r() * 1.3, hue: ["#9fd8ff", "#7fb6ff", "#ffe7a8", "#cfeee0"][Math.floor(r() * 4)], blur: r() > 0.6 ? 2.5 : 0,
  }));
  const bokeh = Array.from({ length: 26 }, (_, i) => ({ i, x: r() * 1200, y: r() * 700, rad: 6 + r() * 34, o: 0.05 + r() * 0.12 }));
  return (
    <svg className="botanical" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <defs>
        <filter id={`b${seed}`}><feGaussianBlur stdDeviation="3.5" /></filter>
        <filter id={`bb${seed}`}><feGaussianBlur stdDeviation="9" /></filter>
        <filter id={`bf${seed}`}><feGaussianBlur stdDeviation="2.5" /></filter>
      </defs>
      {bokeh.map((b) => <circle key={b.i} cx={b.x} cy={b.y} r={b.rad} fill="#cffff0" opacity={b.o} filter={`url(#bb${seed})`} />)}
      {leaves.map((l) => (
        <g key={l.i} transform={`translate(${l.x} ${l.y}) rotate(${l.rot}) scale(${l.s})`} opacity={l.o} filter={l.blur ? `url(#b${seed})` : undefined}>
          <path d="M0 0C18-34 52-52 96-44 62-18 30 2 0 0Z" fill={l.tone} />
          <path d="M0 0C30-14 60-26 90-42" stroke="#9ff0d0" strokeOpacity=".22" strokeWidth="1.2" fill="none" />
        </g>
      ))}
      {flowers.map((f) => (
        <g key={f.i} transform={`translate(${f.x} ${f.y}) scale(${f.s})`} filter={f.blur ? `url(#bf${seed})` : undefined} opacity=".9">
          {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="0" cy="-11" rx="6.5" ry="11" fill={f.hue} transform={`rotate(${a})`} opacity=".85" />)}
          <circle r="4" fill="#ffd77a" />
        </g>
      ))}
    </svg>
  );
}
