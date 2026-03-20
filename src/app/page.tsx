import Link from "next/link";
import { buildMeta } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = buildMeta({
  title: "Attorneys at Law",
  description:
    "Sterling & Hart — Experienced legal counsel for businesses and individuals in Charlotte, NC. A demo by SMVE Web Dev.",
});

const PRACTICE_AREAS = [
  {
    name: "Business Litigation",
    description: "Resolving complex commercial disputes with strategic precision.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
  },
  {
    name: "Real Estate Law",
    description: "Guiding transactions, zoning matters, and property disputes.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    name: "Employment Law",
    description: "Protecting employers and employees through compliance and litigation.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
  {
    name: "Estate Planning",
    description: "Securing your legacy with wills, trusts, and succession plans.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
];

const STATS = [
  { value: "30+", label: "Years of combined experience" },
  { value: "500+", label: "Cases handled" },
  { value: "4", label: "Practice areas" },
  { value: "98%", label: "Client satisfaction" },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative bg-[var(--navy)] text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-72 h-72 rounded-full bg-[var(--gold)]/8 blur-3xl" />
          <div className="absolute bottom-10 left-10 w-48 h-48 rounded-full bg-[var(--gold)]/5 blur-3xl" />
        </div>
        <div className="relative max-w-6xl mx-auto px-6 py-28 lg:py-36">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-6">
              <span className="w-8 h-[2px] bg-[var(--gold)]" />
              <span className="text-xs font-medium tracking-wider uppercase text-[var(--gold)]">
                Attorneys at Law
              </span>
            </div>
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] mb-6"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Counsel you
              <br />
              <span className="text-[var(--gold)]">can trust.</span>
            </h1>
            <p className="text-lg text-white/60 max-w-lg mb-10 leading-relaxed">
              Sterling &amp; Hart provides strategic legal representation for
              businesses and individuals. We combine deep expertise with a
              client-first approach to deliver results that matter.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="inline-block px-8 py-3.5 text-sm font-semibold rounded-lg bg-[var(--gold)] text-[var(--navy)] hover:bg-[var(--gold-light)] transition-colors text-center"
              >
                Request a Consultation
              </Link>
              <Link
                href="/practice-areas"
                className="inline-block px-8 py-3.5 text-sm font-semibold rounded-lg border border-white/20 text-white hover:border-white/40 transition-colors text-center"
              >
                Our Practice Areas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {STATS.map((stat) => (
              <div key={stat.label} className="text-center">
                <p
                  className="text-3xl font-bold text-[var(--navy)] mb-1"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {stat.value}
                </p>
                <p className="text-sm text-[var(--slate)]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[var(--gold)] mb-2">
              What we do
            </p>
            <h2
              className="text-3xl font-bold text-[var(--navy)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Practice Areas
            </h2>
          </div>
          <Link
            href="/practice-areas"
            className="text-sm font-medium text-[var(--gold)] hover:text-[var(--gold-light)] transition-colors"
          >
            Learn more &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRACTICE_AREAS.map((area) => (
            <div
              key={area.name}
              className="bg-white rounded-xl border border-[var(--border)] p-6 hover:shadow-md transition-shadow"
            >
              <div className="text-[var(--gold)] mb-4">{area.icon}</div>
              <h3
                className="text-lg font-bold text-[var(--navy)] mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {area.name}
              </h3>
              <p className="text-sm text-[var(--slate)] leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* About Strip */}
      <section className="bg-[var(--navy)] text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-[var(--gold)] mb-3">
                Our philosophy
              </p>
              <h2
                className="text-3xl font-bold mb-6"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Results-driven representation.
              </h2>
              <div className="space-y-4 text-white/60 leading-relaxed">
                <p>
                  At Sterling &amp; Hart, we believe every client deserves the
                  same level of attention and dedication — whether navigating a
                  complex commercial dispute or planning for the future of a
                  family estate.
                </p>
                <p>
                  Our attorneys bring decades of combined experience to every
                  matter. We take the time to understand your goals and build
                  strategies tailored to your specific situation.
                </p>
              </div>
            </div>

            <div className="relative aspect-square bg-[var(--navy-light)] rounded-2xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--gold)]/5 to-transparent" />
              <div className="text-center px-8 relative z-10">
                <p
                  className="text-7xl font-bold text-white/5"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  S&amp;H
                </p>
                <p className="text-xs tracking-[0.4em] uppercase mt-4 text-white/30">
                  Est. 2008
                </p>
              </div>
              <div className="absolute top-8 right-8 w-20 h-20 rounded-full border border-white/5" />
              <div className="absolute bottom-12 left-12 w-12 h-12 rounded-full border border-[var(--gold)]/10" />
            </div>
          </div>
        </div>
      </section>

      {/* Consultation CTA */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-[var(--navy)] to-[var(--navy-light)] rounded-2xl p-12 lg:p-16 text-center">
          <h2
            className="text-3xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Ready to discuss your case?
          </h2>
          <p className="text-white/50 mb-8 max-w-md mx-auto">
            Schedule a consultation with one of our attorneys. We&apos;ll
            review your situation and outline your options — no obligation.
          </p>
          <Link
            href="/contact"
            className="inline-block px-10 py-3.5 text-sm font-semibold rounded-lg bg-[var(--gold)] text-[var(--navy)] hover:bg-[var(--gold-light)] transition-colors"
          >
            Request a Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
