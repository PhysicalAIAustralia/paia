import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { PaiaLogo } from "@/components/paia/PaiaMark";
import { paia } from "@/content/paia";
import "./globals.css";

const ELITICO_URL = "https://eliticomarketing.com";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  metadataBase: new URL(paia.url),
  title: { default: paia.name, template: `%s — ${paia.name}` },
  description: paia.sub,
  openGraph: { siteName: paia.name, type: "website", locale: "en_AU" },
};

const nav = [
  { href: "#why-australia", label: "Why Australia" },
  { href: "#sectors", label: "Sectors" },
  { href: "#capital", label: "Capital" },
  { href: "#bridge", label: "How we help" },
  { href: "#membership", label: "Membership" },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AU" className={inter.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black"
        >
          Skip to content
        </a>
        <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-canvas/75 backdrop-blur-xl">
          <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-5 sm:px-8">
            <Link href="#top" aria-label={`${paia.name}, back to top`} className="shrink-0">
              <PaiaLogo />
            </Link>
            <nav aria-label="Sections" className="hidden flex-1 items-center gap-1 text-sm lg:flex">
              {nav.map((n) => (
                <a key={n.href} href={n.href} className="rounded-full px-3 py-2 text-soft transition-colors hover:text-white">
                  {n.label}
                </a>
              ))}
            </nav>
            <a href="#join" className="ml-auto rounded-full bg-volt px-4 py-2 text-sm font-semibold text-black transition-colors hover:bg-white lg:ml-0">
              Join PAIA
            </a>
          </div>
        </header>

        <main id="main">{children}</main>

        <footer className="border-t border-line">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <PaiaLogo />
              <p className="mt-4 max-w-sm text-sm text-dim">{paia.tagline}.</p>
            </div>
            <div className="text-sm text-dim sm:text-right">
              <p>
                An initiative of{" "}
                <a href={ELITICO_URL} className="text-white hover:text-gold-bright">
                  Elitico Marketing
                </a>
              </p>
              <a href={`mailto:${paia.email}`} className="mt-1 block hover:text-white">
                {paia.email}
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
