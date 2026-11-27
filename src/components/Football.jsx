import { useId } from 'react';

// A classic black-and-white football: a centre pentagon, five edge pentagons and the seams between them.
const pt = (r, deg) => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];
const poly = (cx, cy, r, rot) =>
  [0, 1, 2, 3, 4].map((k) => pt(r, rot + k * 72)).map(([x, y]) => `${(cx + x).toFixed(2)},${(cy + y).toFixed(2)}`).join(' ');

const centre = poly(0, 0, 15, -90);
const edges = [0, 1, 2, 3, 4].map((k) => {
  const a = -90 + k * 72;
  const [cx, cy] = pt(45, a);
  return { a, cx, cy, points: poly(cx, cy, 13, a + 180) };
});
const seams = edges.flatMap(({ a, cx, cy }) => {
  const [ix, iy] = pt(15, a);          // centre pentagon vertex
  const [ox, oy] = pt(32, a);          // inner tip of the edge pentagon
  const [sx, sy] = pt(13, a + 180 + 72);
  const [ex, ey] = pt(36, a + 36);     // where neighbouring panels meet
  return [
    [ix, iy, ox, oy],
    [cx + sx, cy + sy, ex, ey],
    [ex, ey, ...pt(52, a + 36)],
  ];
});
const seams2 = edges.map(({ a, cx, cy }) => {
  const [sx, sy] = pt(13, a + 180 - 72);
  const [ex, ey] = pt(36, a - 36);
  return [cx + sx, cy + sy, ex, ey];
});

export default function Football({ className = '', size }) {
  const clip = useId();
  return (
    <svg className={className} viewBox="-50 -50 100 100" width={size} height={size} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id={clip}><circle r="47" /></clipPath>
      </defs>
      <circle r="47" fill="#fff" />
      <g clipPath={`url(#${clip})`} fill="#052a17" stroke="#052a17" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <polygon points={centre} />
        {edges.map(({ a, points }) => <polygon key={a} points={points} />)}
        {[...seams, ...seams2].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} fill="none" />
        ))}
      </g>
      <circle r="47" fill="none" stroke="#052a17" strokeWidth="3" />
    </svg>
  );
}
