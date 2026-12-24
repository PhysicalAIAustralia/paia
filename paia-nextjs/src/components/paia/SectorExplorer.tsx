"use client";

import { useState } from "react";
import { sectors } from "@/content/paia";

const icons: Record<string, React.ReactNode> = {
  mining: <path d="M3 17h14M5 17l3-8h4l3 8M8 9V5h4v4" />,
  agriculture: <path d="M10 17V7M10 11c-3 0-5-2-5-5 3 0 5 2 5 5zM10 9c3 0 5-2 5-5-3 0-5 2-5 5z" />,
  defence: <path d="M10 3l6 2v5c0 4-3 6-6 7-3-1-6-3-6-7V5z" />,
  logistics: <path d="M2 6h10v8H2zM12 9h3l3 3v2h-6M5 16a1.5 1.5 0 100-.1M15 16a1.5 1.5 0 100-.1" />,
  construction: <path d="M3 17h14M5 17V9l5-4 5 4v8M8 17v-4h4v4" />,
  "aged-care": <path d="M10 16s-6-3.5-6-8a3.5 3.5 0 016-2 3.5 3.5 0 016 2c0 4.5-6 8-6 8z" />,
  solar: <path d="M3 14l3-8h8l3 8zM5 10h10M8 6l-1 8M12 6l1 8M10 14v3" />,
  "data-centres": <path d="M4 4h12v4H4zM4 10h12v4H4zM7 6h.01M7 12h.01M4 17h12" />,
};

export function SectorExplorer() {
  const [active, setActive] = useState(0);
  const s = sectors[active];

  return (
    <div className="grid gap-4 lg:grid-cols-[1fr_1.15fr]">
      <div role="tablist" aria-label="Application sectors" className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-2">
        {sectors.map((x, i) => (
          <button
            key={x.slug}
            role="tab"
            type="button"
            id={`paia-tab-${x.slug}`}
            aria-selected={i === active}
            aria-controls="paia-sector-panel"
            onClick={() => setActive(i)}
            className={`flex items-center gap-3 rounded-2xl border p-4 text-left transition-colors ${
              i === active ? "border-volt/60 bg-volt/10 text-white" : "border-line bg-white/[0.02] text-soft hover:border-line-strong hover:text-white"
            }`}
          >
            <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl border ${i === active ? "border-volt/50 text-volt" : "border-line-strong text-dim"}`}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {icons[x.slug]}
              </svg>
            </span>
            <span className="text-sm font-medium">{x.name}</span>
          </button>
        ))}
      </div>

      <div id="paia-sector-panel" role="tabpanel" aria-labelledby={`paia-tab-${s.slug}`} className="card relative overflow-hidden p-8 sm:p-10">
        <div className="halo-volt pointer-events-none absolute inset-0 opacity-60" />
        <div key={s.slug} className="relative animate-rise">
          <p className="text-sm text-volt">
            {String(active + 1).padStart(2, "0")} / 08 · {s.name}
          </p>
          <p className="mt-6 text-6xl font-semibold tracking-tighter sm:text-7xl">{s.stat}</p>
          <p className="mt-2 text-soft">{s.statLabel}</p>
          <dl className="mt-10 space-y-6 border-t border-line pt-8">
            <div>
              <dt className="text-xs tracking-wide text-dim uppercase">Pain point</dt>
              <dd className="mt-2 text-lg leading-relaxed text-white">{s.pain}</dd>
            </div>
            <div>
              <dt className="text-xs tracking-wide text-dim uppercase">Opportunity</dt>
              <dd className="mt-2 text-lg leading-relaxed text-white">{s.opportunity}</dd>
            </div>
            {s.examples && (
              <div>
                <dt className="text-xs tracking-wide text-dim uppercase">Australian examples</dt>
                <dd className="mt-2 flex flex-wrap gap-2">
                  {s.examples.split(", ").map((e) => (
                    <span key={e} className="rounded-full border border-line-strong px-3 py-1 text-sm text-soft">{e}</span>
                  ))}
                </dd>
              </div>
            )}
          </dl>
        </div>
      </div>
    </div>
  );
}
