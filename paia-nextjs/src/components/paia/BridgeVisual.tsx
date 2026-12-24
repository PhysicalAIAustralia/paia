// Two-way bridge: Australia hub on the left, international markets on the
// right, with startups flowing out (teal) and in (gold).
const markets = [
  { label: "United States", y: 70 },
  { label: "China", y: 150 },
  { label: "Southeast Asia", y: 230 },
  { label: "Europe", y: 310 },
];

export function BridgeVisual() {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-line-strong bg-surface/80 p-4 shadow-[0_40px_120px_-30px_rgba(94,240,200,0.3)] backdrop-blur-xl sm:p-6">
      <div className="flex items-center justify-between border-b border-line pb-3 text-xs text-dim">
        <span>Two-way bridge</span>
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1.5"><span className="h-1.5 w-4 rounded-full bg-volt" /> Outbound</span>
          <span className="flex items-center gap-1.5"><span className="h-1.5 w-4 rounded-full bg-gold-bright" /> Inbound</span>
        </span>
      </div>
      <svg viewBox="0 0 640 380" className="mt-2 h-auto w-full" role="img" aria-label="Diagram: Physical AI startups flowing from Australia to the US, China, Southeast Asia and Europe, and back into Australia">
        <defs>
          <radialGradient id="hub" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5ef0c8" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#5ef0c8" stopOpacity="0" />
          </radialGradient>
          <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
            <circle cx="1.5" cy="1.5" r="1.2" fill="rgb(255 255 255 / 0.08)" />
          </pattern>
        </defs>
        <rect width="640" height="380" fill="url(#dots)" />

        {markets.map((m) => (
          <g key={m.label}>
            <path d={`M150 190 C 300 190, 330 ${m.y - 14}, 470 ${m.y - 6}`} fill="none" stroke="#5ef0c8" strokeOpacity="0.85" strokeWidth="1.6" className="dash-travel" />
            <path d={`M470 ${m.y + 6} C 330 ${m.y + 14}, 300 200, 150 200`} fill="none" stroke="#f0c566" strokeOpacity="0.85" strokeWidth="1.6" className="dash-travel" />
            <rect x="470" y={m.y - 22} width="150" height="44" rx="12" fill="#151517" stroke="rgb(255 255 255 / 0.14)" />
            <circle cx="490" cy={m.y} r="4" fill="#5ef0c8" />
            <text x="504" y={m.y + 4.5} fill="#e7e7ea" fontSize="14" fontWeight="500">{m.label}</text>
          </g>
        ))}

        <circle cx="105" cy="195" r="95" fill="url(#hub)" />
        <rect x="30" y="140" width="150" height="110" rx="18" fill="#0b0b0c" stroke="#5ef0c8" strokeOpacity="0.6" />
        <text x="105" y="180" textAnchor="middle" fill="#5ef0c8" fontSize="11" letterSpacing="2">PAIA HUB</text>
        <text x="105" y="206" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="600">Australia</text>
        <text x="105" y="228" textAnchor="middle" fill="#8a8a8f" fontSize="11">Sydney · Brisbane</text>
      </svg>
      <div className="grid grid-cols-2 gap-2 border-t border-line pt-3 text-xs">
        <p className="text-soft"><span className="text-volt">Outbound:</span> investors, customers, channel partners</p>
        <p className="text-soft"><span className="text-gold-bright">Inbound:</span> market entry, pilots, Australian capital</p>
      </div>
    </div>
  );
}
