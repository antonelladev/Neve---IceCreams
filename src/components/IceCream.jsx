// Cucurucho doble ilustrado en SVG. Los colores y la decoración cambian según el sabor.
import { useId } from "react";
import { INGREDIENTS } from "./Ingredients";

function scoopPath(cx, cy, r, drips) {
  const base = cy + r * 0.28;
  const left = cx - r;
  const right = cx + r;
  let d = `M ${left} ${base} C ${left} ${cy - r * 1.25}, ${right} ${cy - r * 1.25}, ${right} ${base}`;
  const n = 7;
  const w = (2 * r) / n;
  for (let i = 0; i < n; i++) {
    const x0 = right - i * w;
    const x1 = x0 - w;
    const drip = drips[i];
    if (drip) {
      d += ` C ${x0 + 2} ${base + drip * 1.25}, ${x1 - 2} ${base + drip * 1.25}, ${x1} ${base}`;
    } else {
      d += ` Q ${(x0 + x1) / 2} ${base + r * 0.16}, ${x1} ${base}`;
    }
  }
  return d + " Z";
}

// Pseudoaleatorio con semilla, para que los trocitos queden siempre en el mismo lugar.
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

// Salsa que cubre la bocha de arriba y chorrea por los costados.
function saucePath() {
  const left = 134, right = 266, y = 136;
  let d = `M ${left} ${y} C ${left + 6} ${y - 82}, ${right - 6} ${y - 82}, ${right} ${y}`;
  const drips = [0, 26, 8, 40, 0, 18];
  const w = (right - left) / drips.length;
  drips.forEach((len, i) => {
    const x0 = right - i * w;
    const x1 = x0 - w;
    d += len
      ? ` C ${x0 + 1} ${y + len * 1.3}, ${x1 - 1} ${y + len * 1.3}, ${x1} ${y}`
      : ` Q ${(x0 + x1) / 2} ${y + 9}, ${x1} ${y}`;
  });
  return d + " Z";
}

function Scoop({ cx, cy, r, drips, colors, bits, seed }) {
  const id = useId();
  const d = scoopPath(cx, cy, r, drips);
  const rand = seeded(seed);
  const dots = bits
    ? Array.from({ length: bits.count }).map(() => {
        const a = rand() * Math.PI * 2;
        const rr = Math.sqrt(rand()) * r * 0.85;
        return {
          x: cx + Math.cos(a) * rr,
          y: cy + Math.sin(a) * rr * 0.75,
          s: bits.size * (0.6 + rand() * 0.8),
          rot: rand() * 180,
          c: bits.colors[Math.floor(rand() * bits.colors.length)],
        };
      })
    : [];
  return (
    <g>
      <defs>
        <radialGradient id={`${id}g`} cx="34%" cy="28%" r="80%">
          <stop offset="0" stopColor={colors[0]} />
          <stop offset="0.5" stopColor={colors[1]} />
          <stop offset="1" stopColor={colors[2]} />
        </radialGradient>
        <clipPath id={`${id}c`}>
          <path d={d} />
        </clipPath>
      </defs>
      <path d={d} fill="#000" opacity="0.22" transform="translate(4 10)" />
      <path d={d} fill={`url(#${id}g)`} />
      <g clipPath={`url(#${id}c)`}>
        {dots.map((p, i) =>
          bits.shape === "chip" ? (
            <rect key={i} x={p.x} y={p.y} width={p.s} height={p.s * 0.8} rx={p.s * 0.2} fill={p.c} transform={`rotate(${p.rot} ${p.x} ${p.y})`} />
          ) : (
            <ellipse key={i} cx={p.x} cy={p.y} rx={p.s} ry={p.s * 0.7} fill={p.c} transform={`rotate(${p.rot} ${p.x} ${p.y})`} />
          )
        )}
        {/* textura cremosa */}
        <path d={`M ${cx - r * 0.8} ${cy + r * 0.05} Q ${cx - r * 0.2} ${cy - r * 0.15} ${cx + r * 0.3} ${cy + r * 0.1}`} stroke="#fff" strokeWidth="5" fill="none" opacity="0.18" strokeLinecap="round" />
        <path d={`M ${cx - r * 0.3} ${cy + r * 0.3} Q ${cx + r * 0.2} ${cy + r * 0.1} ${cx + r * 0.75} ${cy + r * 0.25}`} stroke="#000" strokeWidth="5" fill="none" opacity="0.08" strokeLinecap="round" />
      </g>
      <ellipse cx={cx - r * 0.42} cy={cy - r * 0.42} rx={r * 0.26} ry={r * 0.15} fill="#fff" opacity="0.45" transform={`rotate(-30 ${cx - r * 0.42} ${cy - r * 0.42})`} />
      <circle cx={cx - r * 0.12} cy={cy - r * 0.62} r={r * 0.05} fill="#fff" opacity="0.6" />
    </g>
  );
}

function Cone() {
  const id = useId();
  return (
    <g>
      <defs>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f6cf8d" />
          <stop offset="0.55" stopColor="#e2a458" />
          <stop offset="1" stopColor="#b8742f" />
        </linearGradient>
        <linearGradient id={`${id}r`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2c178" />
          <stop offset="1" stopColor="#c4823b" />
        </linearGradient>
        <pattern id={`${id}p`} width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="24" height="24" fill="none" />
          <path d="M0 0 H24 M0 0 V24" stroke="#9b5d22" strokeWidth="3.2" opacity="0.55" />
          <path d="M2 2 H22" stroke="#fff3d6" strokeWidth="1.5" opacity="0.35" />
        </pattern>
        <clipPath id={`${id}k`}>
          <path d="M122 300 L278 300 L206 535 Q200 548 194 535 Z" />
        </clipPath>
      </defs>
      <path d="M122 300 L278 300 L206 535 Q200 548 194 535 Z" fill={`url(#${id}c)`} />
      <g clipPath={`url(#${id}k)`}>
        <rect x="100" y="290" width="200" height="260" fill={`url(#${id}p)`} />
        <path d="M200 300 L278 300 L206 545 Z" fill="#5a2c0a" opacity="0.18" />
        <path d="M140 300 L160 300 L200 540 Z" fill="#fff" opacity="0.14" />
      </g>
      <rect x="112" y="288" width="176" height="30" rx="14" fill={`url(#${id}r)`} />
      <rect x="112" y="288" width="176" height="30" rx="14" fill={`url(#${id}p)`} opacity="0.6" />
      <rect x="124" y="292" width="110" height="5" rx="2.5" fill="#fff" opacity="0.35" />
    </g>
  );
}

function Topping({ type, x, y, size, rot, color }) {
  const C = INGREDIENTS[type];
  const s = size / 100;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s}) translate(-50 -50)`}>
      <C color={color} />
    </g>
  );
}

export default function IceCream({ flavor }) {
  const { scoops, sauce, toppings, bits } = flavor.product;
  return (
    <svg viewBox="0 0 400 570" width="100%" height="100%" role="img" aria-label={`Cucurucho de ${flavor.name}`}>
      <Cone />
      <Scoop cx={200} cy={268} r={96} drips={[0, 30, 0, 0, 44, 0, 22]} colors={scoops[0]} bits={bits} seed={11} />
      <Scoop cx={200} cy={168} r={82} drips={[0, 0, 36, 0, 0, 26, 0]} colors={scoops[1]} bits={bits} seed={29} />
      {sauce && (
        <g>
          <path d={saucePath()} fill="#000" opacity="0.18" transform="translate(2 6)" />
          <path d={saucePath()} fill={sauce} />
          <path d="M146 112 C 168 84, 222 80, 250 104" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.4" />
          <circle cx="164" cy="128" r="3" fill="#fff" opacity="0.5" />
        </g>
      )}
      {toppings.map((t, i) => (
        <Topping key={i} {...t} />
      ))}
    </svg>
  );
}
