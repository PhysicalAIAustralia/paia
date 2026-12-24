// Provisional mark for Physical AI Australia: a robotic joint (two linked
// segments) inside a rounded square, with a Southern Cross star. Replace with
// the final logo when designed.
export function PaiaMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="paia-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5ef0c8" />
          <stop offset="100%" stopColor="#f0c566" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="10" fill="#0b0b0c" stroke="url(#paia-g)" strokeWidth="1.5" />
      <path d="M11 29 L18 18 L28 14" fill="none" stroke="url(#paia-g)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="11" cy="29" r="3" fill="#5ef0c8" />
      <circle cx="18" cy="18" r="3" fill="#0b0b0c" stroke="#5ef0c8" strokeWidth="2" />
      <circle cx="28" cy="14" r="2.2" fill="#f0c566" />
      <path d="M30 26l.8 1.7 1.8.3-1.3 1.3.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.3 1.8-.3z" fill="#f0c566" />
    </svg>
  );
}

export function PaiaLogo() {
  return (
    <span className="inline-flex items-center gap-2.5">
      <PaiaMark />
      <span className="leading-none">
        <span className="block text-[15px] font-semibold tracking-tight text-white">Physical AI Australia</span>
        <span className="mt-0.5 block text-[10px] tracking-[0.2em] text-dim uppercase">PAIA · 具身智能澳洲</span>
      </span>
    </span>
  );
}
