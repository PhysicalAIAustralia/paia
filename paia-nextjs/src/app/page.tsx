import type { Metadata } from "next";
import { BridgeVisual } from "@/components/paia/BridgeVisual";
import { JoinForm } from "@/components/paia/JoinForm";
import { SectorExplorer } from "@/components/paia/SectorExplorer";
import {
  benefits,
  capital,
  demand,
  gap,
  headlineStats,
  location,
  network,
  paia,
  policy,
  rdti,
  sources,
  twoWay,
} from "@/content/paia";

export const metadata: Metadata = {
  title: { absolute: "Physical AI Australia (PAIA): the Physical AI startup bridge" },
  description: paia.sub,
  alternates: { canonical: paia.url },
  openGraph: { title: "Physical AI Australia", description: paia.sub, url: paia.url, siteName: "Physical AI Australia" },
};

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 text-sm text-volt">
      <span className="tabular-nums">{n}</span>
      <span className="h-px w-8 bg-volt/50" />
      {children}
    </p>
  );
}

export default function PaiaPage() {
  return (
    <div id="top">
      {/* HERO */}
      <section className="relative overflow-hidden pb-24 pt-32 sm:pt-40">
        <div className="grid-lines pointer-events-none absolute inset-0 -z-10" />
        <div className="halo-volt pointer-events-none absolute inset-x-0 -top-32 -z-10 h-[620px] blur-2xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <span className="inline-flex animate-rise items-center gap-2 rounded-full border border-volt/40 bg-volt/10 px-3 py-1 text-xs text-volt">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-volt" /> Founding members now open
            </span>
            <h1 className="display mt-6 animate-rise text-5xl [animation-delay:80ms] sm:text-7xl">
              The <span className="text-gradient-volt">Physical AI</span> startup bridge between Australia and the world
            </h1>
            <p className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-soft [animation-delay:160ms]">{paia.sub}</p>
            <div className="mt-8 flex animate-rise flex-wrap gap-3 [animation-delay:220ms]">
              <a href="#join" className="rounded-full bg-volt px-5 py-2.5 text-sm font-semibold text-black hover:bg-white">
                Become a founding member
              </a>
              <a href="#why-australia" className="rounded-full border border-line-strong bg-white/5 px-5 py-2.5 text-sm font-medium hover:bg-white/10">
                Why Australia
              </a>
            </div>
          </div>
          <div className="animate-rise [animation-delay:260ms]">
            <BridgeVisual />
          </div>
        </div>
      </section>

      {/* HEADLINE STATS */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <dl className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line lg:grid-cols-4">
          {headlineStats.map((s) => (
            <div key={s.label} className="flex flex-col gap-2 bg-canvas p-6 sm:p-8">
              <dt className="text-sm text-dim">{s.label}</dt>
              <dd className="order-first text-4xl font-semibold tracking-tighter sm:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* WHY AUSTRALIA: POLICY + DEMAND */}
      <section id="why-australia" className="mx-auto max-w-7xl scroll-mt-20 px-5 pt-32 sm:px-8">
        <Eyebrow n="01">Why enter the Australian market</Eyebrow>
        <h2 className="headline reveal mt-5 max-w-3xl text-4xl sm:text-5xl">
          National-level support, and a country that <span className="text-dim">needs robots more than most.</span>
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {policy.map((p) => (
            <div key={p.title} className="reveal card p-8">
              <p className="text-xs tracking-wide text-volt uppercase">Policy</p>
              <h3 className="mt-4 text-2xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-dim">{p.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {demand.map((d) => (
            <div key={d.title} className="reveal card flex flex-col p-6">
              <p className="text-xs tracking-wide text-gold-bright uppercase">Demand</p>
              <p className="mt-6 text-4xl font-semibold tracking-tighter">
                {d.value}
                <span className="ml-1 text-base font-normal text-dim">{d.unit}</span>
              </p>
              <h3 className="mt-4 font-semibold">{d.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-dim">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTORS */}
      <section id="sectors" className="mx-auto max-w-7xl scroll-mt-20 px-5 pt-32 sm:px-8">
        <Eyebrow n="02">Eight application sectors</Eyebrow>
        <h2 className="headline reveal mt-5 max-w-3xl text-4xl sm:text-5xl">Where Physical AI meets Australia&apos;s biggest gaps</h2>
        <p className="reveal mt-4 max-w-2xl text-lg text-dim">Select a sector to see the pain point, the opportunity and Australian companies already building.</p>
        <div className="mt-12">
          <SectorExplorer />
        </div>
      </section>

      {/* CAPITAL + COST */}
      <section id="capital" className="mx-auto max-w-7xl scroll-mt-20 px-5 pt-32 sm:px-8">
        <Eyebrow n="03">Capital & cost</Eyebrow>
        <h2 className="headline reveal mt-5 max-w-3xl text-4xl sm:text-5xl">
          A deep pool of capital, and <span className="text-dim">hardware funding is heating up.</span>
        </h2>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
            {capital.map((c) => (
              <div key={c.title} className="reveal card p-6">
                <p className="text-4xl font-semibold tracking-tighter">{c.value}</p>
                <h3 className="mt-4 font-semibold">{c.title}</h3>
                <p className="mt-1 text-sm text-dim">{c.text}</p>
              </div>
            ))}
          </div>
          <div className="reveal card relative flex flex-col overflow-hidden p-8">
            <div className="halo-volt pointer-events-none absolute inset-0" />
            <p className="relative text-xs tracking-wide text-volt uppercase">Cost advantage</p>
            <p className="relative mt-6 text-7xl font-semibold tracking-tighter">{rdti.value}</p>
            <h3 className="relative mt-2 text-xl font-semibold">{rdti.title}</h3>
            <p className="relative mt-3 text-sm leading-relaxed text-soft">{rdti.text}</p>
            <p className="relative mt-auto border-t border-line pt-4 text-xs leading-relaxed text-dim">⚠︎ {rdti.caveat}</p>
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section className="mx-auto max-w-7xl px-5 pt-32 sm:px-8">
        <Eyebrow n="04">Location</Eyebrow>
        <h2 className="headline reveal mt-5 max-w-3xl text-4xl sm:text-5xl">A springboard into Asia-Pacific</h2>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {location.map((l, i) => (
            <li key={l.title} className="reveal card p-8">
              <span className="text-sm text-volt tabular-nums">0{i + 1}</span>
              <h3 className="mt-8 text-2xl font-semibold tracking-tight">{l.title}</h3>
              <p className="mt-3 leading-relaxed text-dim">{l.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* THE GAP */}
      <section className="mx-auto max-w-7xl px-5 pt-32 sm:px-8">
        <Eyebrow n="05">The gap we fill</Eyebrow>
        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-4">
            {gap.others.map((o) => (
              <div key={o.name} className="reveal card p-6 opacity-80">
                <p className="text-xs tracking-wide text-dim uppercase">Today</p>
                <h3 className="mt-3 text-lg font-semibold">{o.name}</h3>
                <p className="mt-1.5 text-sm text-dim">{o.note}</p>
              </div>
            ))}
          </div>
          <div className="reveal relative overflow-hidden rounded-3xl border border-volt/40 bg-gradient-to-br from-volt/15 via-transparent to-gold/10 p-8 sm:p-10">
            <p className="text-xs tracking-wide text-volt uppercase">Physical AI Australia</p>
            <p className="headline mt-6 text-3xl sm:text-4xl">A two-way bridge focused only on Physical AI.</p>
            <p className="mt-5 text-lg leading-relaxed text-soft">{gap.us}</p>
            <ul className="mt-8 grid gap-2 sm:grid-cols-3">
              {["Physical AI only", "Outbound and inbound", "Investment matching"].map((t) => (
                <li key={t} className="rounded-xl border border-volt/30 bg-black/30 px-3 py-2.5 text-sm">
                  ✓ {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* TWO-WAY SERVICES */}
      <section id="bridge" className="mx-auto max-w-7xl scroll-mt-20 px-5 pt-32 sm:px-8">
        <Eyebrow n="06">How we help</Eyebrow>
        <h2 className="headline reveal mt-5 max-w-3xl text-4xl sm:text-5xl">Two-way services</h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {[twoWay.outbound, twoWay.inbound].map((side, i) => (
            <div key={side.title} className="reveal card p-8 sm:p-10">
              <p className={`text-sm ${i === 0 ? "text-volt" : "text-gold-bright"}`}>{side.zh}</p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight">{side.title}</h3>
              <ul className="mt-8 space-y-4">
                {side.points.map((pt) => (
                  <li key={pt} className="flex gap-3 border-t border-line pt-4 text-soft">
                    <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${i === 0 ? "bg-volt" : "bg-gold-bright"}`} />
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* NETWORK */}
      <section className="mx-auto max-w-7xl px-5 pt-32 sm:px-8">
        <Eyebrow n="07">Our network</Eyebrow>
        <h2 className="headline reveal mt-5 max-w-3xl text-4xl sm:text-5xl">Connecting the whole Physical AI ecosystem</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {network.map((n) => (
            <div key={n.title} className="reveal card p-6">
              <h3 className="text-lg font-semibold">{n.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-dim">{n.text}</p>
            </div>
          ))}
        </div>
        <div className="reveal mt-4 flex flex-col gap-6 rounded-3xl border border-line-strong p-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm text-gold-bright">Backed by Elitico Marketing</p>
            <p className="mt-2 max-w-2xl text-soft">
              PAIA is an initiative of Elitico, a full-service marketing agency with headquarters in Sydney and Guangzhou and
              15+ years of combined experience bridging Australian and Asian markets: launches, expos, investor material and
              community programs.
            </p>
          </div>
          <a href="https://eliticomarketing.com/about" className="shrink-0 rounded-full border border-line-strong px-5 py-2.5 text-sm hover:bg-white/5">
            About Elitico
          </a>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section id="membership" className="mx-auto max-w-7xl scroll-mt-20 px-5 pt-32 sm:px-8">
        <Eyebrow n="08">Member benefits</Eyebrow>
        <h2 className="headline reveal mt-5 max-w-3xl text-4xl sm:text-5xl">What members get</h2>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <div key={b.title} className="reveal card p-6">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-volt/15 text-sm font-semibold text-volt">{i + 1}</span>
              <h3 className="mt-8 text-lg font-semibold">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-dim">{b.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* JOIN */}
      <section id="join" className="relative mt-32 scroll-mt-20 overflow-hidden pb-24 pt-24">
        <div className="halo-volt pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px] blur-3xl" />
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="display text-5xl sm:text-6xl">Join us</h2>
            <p className="mt-5 text-lg leading-relaxed text-soft">
              We&apos;re gathering founding members: Physical AI startups in Australia and abroad, investors, industry partners,
              researchers and government. Register your interest and we&apos;ll be in touch.
            </p>
            <a href={`mailto:${paia.email}`} className="mt-6 inline-block text-white underline decoration-volt underline-offset-8 hover:text-volt">
              {paia.email}
            </a>
          </div>
          <JoinForm />
        </div>
      </section>

      {/* SOURCES */}
      <section className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
        <details className="group rounded-2xl border border-line p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between text-sm text-soft">
            Data sources
            <span className="text-dim transition-transform group-open:rotate-45">+</span>
          </summary>
          <ul className="mt-5 space-y-2 text-sm text-dim">
            {sources.map((s) => (
              <li key={s}>· {s}</li>
            ))}
          </ul>
        </details>
      </section>
    </div>
  );
}
