export default function Logo() {
  return (
    <a className="logo" href="#" aria-label="Nevé, heladería artesanal">
      <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
        <circle cx="24" cy="24" r="23" fill="#fff" />
        <path d="M15 22 C 15 12, 33 12, 33 22 C 33 25, 30 25, 29 23 C 28 26, 25 26, 24 23 C 23 26, 20 26, 19 23 C 18 25, 15 25, 15 22 Z" fill="currentColor" />
        <path d="M17 26 L31 26 L24 39 Z" fill="#e3a458" />
        <path d="M20 28 L27 35 M28 28 L21 35" stroke="#a8692b" strokeWidth="1.4" />
      </svg>
      <span>nevé</span>
    </a>
  );
}
