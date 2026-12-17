// Ilustraciones vectoriales de ingredientes. Cada una se dibuja en una caja de 100x100.
import { useId } from "react";

export function Strawberry() {
  const id = useId();
  return (
    <g>
      <defs>
        <radialGradient id={`${id}b`} cx="35%" cy="35%" r="75%">
          <stop offset="0" stopColor="#ff8a96" />
          <stop offset="0.45" stopColor="#f0213f" />
          <stop offset="1" stopColor="#a50c25" />
        </radialGradient>
        <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fe06a" />
          <stop offset="1" stopColor="#2e8a3a" />
        </linearGradient>
      </defs>
      <path d="M50 94 C 20 82, 8 54, 16 35 C 24 18, 43 22, 50 27 C 57 22, 76 18, 84 35 C 92 54, 80 82, 50 94 Z" fill={`url(#${id}b)`} />
      {[[34, 42], [50, 40], [66, 42], [28, 56], [42, 55], [58, 55], [72, 56], [36, 69], [50, 70], [64, 69], [44, 82], [56, 82]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx="1.6" ry="2.4" fill="#ffe7a1" opacity="0.9" transform={`rotate(${(x - 50) * 0.6} ${x} ${y})`} />
      ))}
      <ellipse cx="33" cy="42" rx="7" ry="12" fill="#fff" opacity="0.28" transform="rotate(25 33 42)" />
      <path d="M50 30 C 40 30, 30 22, 26 16 C 36 18, 44 20, 50 24 C 48 16, 50 10, 56 6 C 56 14, 54 20, 52 24 C 58 18, 68 16, 76 17 C 70 24, 60 30, 50 30 Z" fill={`url(#${id}l)`} />
    </g>
  );
}

export function Blueberry() {
  const id = useId();
  return (
    <g>
      <defs>
        <radialGradient id={`${id}b`} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#8f9bff" />
          <stop offset="0.5" stopColor="#4249b8" />
          <stop offset="1" stopColor="#1c1f5c" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="52" r="36" fill={`url(#${id}b)`} />
      <circle cx="50" cy="52" r="36" fill="#c9d0ff" opacity="0.12" />
      <path d="M50 22 l4 7 l8 -1 l-5 6 l4 7 l-8 -3 l-6 5 l0 -8 l-7 -4 l8 -2 Z" fill="#191b4a" />
      <ellipse cx="36" cy="44" rx="8" ry="12" fill="#fff" opacity="0.22" transform="rotate(30 36 44)" />
    </g>
  );
}

export function ChocoChunk() {
  const id = useId();
  return (
    <g>
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8a4b2c" />
          <stop offset="1" stopColor="#3b1c0e" />
        </linearGradient>
      </defs>
      <rect x="14" y="14" width="72" height="72" rx="10" fill="#2e150a" />
      <rect x="12" y="10" width="72" height="72" rx="10" fill={`url(#${id}a)`} />
      <rect x="20" y="18" width="25" height="25" rx="4" fill="#6e3a21" />
      <rect x="51" y="18" width="25" height="25" rx="4" fill="#6e3a21" />
      <rect x="20" y="49" width="25" height="25" rx="4" fill="#5a2e19" />
      <rect x="51" y="49" width="25" height="25" rx="4" fill="#5a2e19" />
      <path d="M22 20 h21" stroke="#b77650" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      <path d="M53 20 h21" stroke="#b77650" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
    </g>
  );
}

export function Pistachio() {
  const id = useId();
  return (
    <g>
      <defs>
        <radialGradient id={`${id}s`} cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#fbf0d4" />
          <stop offset="1" stopColor="#c8a873" />
        </radialGradient>
        <radialGradient id={`${id}n`} cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#d6ec8f" />
          <stop offset="1" stopColor="#6c9a2c" />
        </radialGradient>
      </defs>
      <g transform="rotate(-25 50 50)">
        <ellipse cx="50" cy="50" rx="27" ry="40" fill={`url(#${id}s)`} />
        <ellipse cx="54" cy="50" rx="15" ry="31" fill={`url(#${id}n)`} />
        <path d="M46 26 C 52 38, 50 56, 44 72" stroke="#8a4f78" strokeWidth="5" fill="none" strokeLinecap="round" opacity="0.65" />
        <path d="M30 30 C 26 44, 26 58, 32 72" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.45" />
      </g>
    </g>
  );
}

export function MangoCube() {
  return (
    <g>
      <path d="M50 12 L86 30 L50 48 L14 30 Z" fill="#ffe17d" />
      <path d="M14 30 L50 48 L50 90 L14 72 Z" fill="#ffae2b" />
      <path d="M86 30 L50 48 L50 90 L86 72 Z" fill="#ef7f12" />
      <path d="M24 32 L50 20" stroke="#fff6c9" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
    </g>
  );
}

export function MintLeaf() {
  const id = useId();
  return (
    <g>
      <defs>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#9be77e" />
          <stop offset="1" stopColor="#25803a" />
        </linearGradient>
      </defs>
      <path d="M50 94 C 18 74, 12 36, 50 6 C 88 36, 82 74, 50 94 Z" fill={`url(#${id}m)`} />
      <path d="M50 90 L50 14" stroke="#1f6b30" strokeWidth="2.5" opacity="0.6" />
      {[30, 46, 62].map((y) => (
        <g key={y} stroke="#1f6b30" strokeWidth="2" opacity="0.45" fill="none">
          <path d={`M50 ${y + 10} Q 40 ${y + 4} 32 ${y}`} />
          <path d={`M50 ${y + 10} Q 60 ${y + 4} 68 ${y}`} />
        </g>
      ))}
    </g>
  );
}

export function Sprinkle({ color = "#ffffff" }) {
  return (
    <g>
      <rect x="40" y="18" width="20" height="64" rx="10" fill={color} />
      <rect x="44" y="24" width="5" height="40" rx="2.5" fill="#fff" opacity="0.45" />
    </g>
  );
}

export function WaferRoll() {
  return (
    <g>
      <rect x="40" y="4" width="20" height="92" rx="6" fill="#d9a05b" />
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} d={`M40 ${12 + i * 11} L60 ${6 + i * 11}`} stroke="#9a5f25" strokeWidth="3" />
      ))}
      <rect x="44" y="4" width="4" height="92" rx="2" fill="#fff" opacity="0.3" />
    </g>
  );
}

export function Raspberry() {
  return (
    <g>
      {[[50, 26], [36, 36], [64, 36], [28, 52], [50, 46], [72, 52], [38, 64], [62, 64], [50, 78], [50, 62]].map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="13" fill="#c2124a" />
          <circle cx={x - 3} cy={y - 4} r="4" fill="#ff7fa6" opacity="0.7" />
        </g>
      ))}
    </g>
  );
}

const MAP = {
  strawberry: Strawberry,
  blueberry: Blueberry,
  choco: ChocoChunk,
  pistachio: Pistachio,
  mango: MangoCube,
  mint: MintLeaf,
  sprinkle: Sprinkle,
  wafer: WaferRoll,
  raspberry: Raspberry,
};

export function Ingredient({ type, color }) {
  const C = MAP[type];
  return (
    <svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true">
      <C color={color} />
    </svg>
  );
}

export { MAP as INGREDIENTS };
