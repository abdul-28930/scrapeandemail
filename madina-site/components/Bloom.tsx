// Decorative macro-flower (pure SVG, layered translucent petals). Not interactive.
export default function Bloom({ id, className = "" }: { id: string; className?: string }) {
  const rings = [
    { n: 10, len: 150, w: 46, rot: 0, g: "a", o: 0.55 },
    { n: 9, len: 120, w: 42, rot: 18, g: "b", o: 0.7 },
    { n: 8, len: 90, w: 36, rot: 10, g: "c", o: 0.85 },
    { n: 6, len: 56, w: 26, rot: 30, g: "d", o: 0.95 },
  ];
  return (
    <svg className={`bloom ${className}`} viewBox="0 0 400 400" aria-hidden focusable="false">
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bff3df" /><stop offset="1" stopColor="#1f9a78" /></linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9fff6" /><stop offset="1" stopColor="#4cc2a0" /></linearGradient>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#9fe3cc" /></linearGradient>
        <linearGradient id={`${id}d`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff6d6" /><stop offset="1" stopColor="#e4c77f" /></linearGradient>
        <radialGradient id={`${id}g`}><stop offset="0" stopColor="#ffe7a8" /><stop offset="1" stopColor="#c9a24b" stopOpacity="0" /></radialGradient>
      </defs>
      <g transform="translate(200 200)">
        {rings.map((r, ri) =>
          Array.from({ length: r.n }, (_, i) => (
            <ellipse key={`${ri}-${i}`} cx="0" cy={-r.len * 0.55} rx={r.w} ry={r.len * 0.55} fill={`url(#${id}${r.g})`} opacity={r.o}
              transform={`rotate(${r.rot + (360 / r.n) * i})`} stroke="#fff" strokeOpacity=".35" strokeWidth="1" />
          ))
        )}
        <circle r="46" fill={`url(#${id}g)`} />
        {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={Math.cos(i * 0.9) * 20} cy={Math.sin(i * 0.9) * 20} r="3" fill="#ffd77a" />)}
      </g>
    </svg>
  );
}
