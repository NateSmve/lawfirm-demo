import Link from "next/link";
import { buildMeta } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = buildMeta({
  title: "Practice Areas",
  description:
    "Sterling & Hart practice areas — business litigation, real estate law, employment law, and estate planning.",
  path: "/practice-areas",
});

const AREAS = [
  {
    name: "Business Litigation",
    tagline: "Strategic advocacy for complex commercial disputes",
    description:
      "We represent businesses in contract disputes, shareholder conflicts, breach of fiduciary duty claims, trade secret misappropriation, and other commercial litigation. Our approach combines thorough preparation with decisive courtroom strategy.",
    services: [
      "Contract disputes & breach claims",
      "Shareholder & partnership disputes",
      "Trade secret & non-compete litigation",
      "Fraud & business tort claims",
      "Alternative dispute resolution & mediation",
    ],
  },
  {
    name: "Real Estate Law",
    tagline: "Guiding complex property transactions and disputes",
    description:
      "From commercial acquisitions to zoning challenges, our real estate practice handles the full spectrum of property law. We advise developers, investors, landlords, and tenants on transactions, land use matters, and litigation.",
    services: [
      "Commercial & residential transactions",
      "Zoning & land use permitting",
      "Landlord-tenant disputes",
      "Title disputes & quiet title actions",
      "Construction contract review",
    ],
  },
  {
    name: "Employment Law",
    tagline: "Protecting businesses and employees alike",
    description:
      "We counsel employers on compliance, draft employment agreements, and defend against claims. We also represent employees in wrongful termination, discrimination, and wage disputes. Our goal is fair, effective resolution.",
    services: [
      "Wrongful termination claims",
      "Discrimination & harassment defense",
      "Employment agreement drafting",
      "Non-compete & restrictive covenant enforcement",
      "Wage & hour compliance",
    ],
  },
  {
    name: "Estate Planning",
    tagline: "Securing your legacy for future generations",
    description:
      "Our estate planning attorneys help individuals and families protect their assets and plan for the future. We draft wills, establish trusts, and develop comprehensive succession plans tailored to each client\u2019s unique circumstances.",
    services: [
      "Will & trust drafting",
      "Estate & gift tax planning",
      "Business succession planning",
      "Powers of attorney & healthcare directives",
      "Probate & estate administration",
    ],
  },
];

export default function PracticeAreasPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-[var(--navy)] text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[2px] bg-[var(--gold)]" />
            <span className="text-xs font-medium tracking-wider uppercase text-[var(--gold)]">
              What we do
            </span>
          </div>
          <h1
            className="text-4xl sm:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Practice Areas
          </h1>
          <p className="text-lg text-white/60 max-w-xl">
            Sterling &amp; Hart provides focused legal counsel across four core
            practice areas, each led by attorneys with deep subject-matter expertise.
          </p>
        </div>
      </section>

      {/* Practice Areas */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="space-y-16">
          {AREAS.map((area, i) => (
            <div
              key={area.name}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-start ${
                i > 0 ? "pt-16 border-t border-[var(--border)]" : ""
              }`}
            >
              <div>
                <p className="text-xs font-medium tracking-wider uppercase text-[var(--gold)] mb-2">
                  0{i + 1}
                </p>
                <h2
                  className="text-2xl font-bold text-[var(--navy)] mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {area.name}
                </h2>
                <p className="text-[var(--slate)] italic mb-4">{area.tagline}</p>
                <p className="text-[var(--slate)] leading-relaxed">
                  {area.description}
                </p>
              </div>
              <div className="bg-white rounded-xl border border-[var(--border)] p-6">
                <p className="text-sm font-semibold uppercase tracking-wider text-[var(--navy)] mb-4">
                  Key Services
                </p>
                <ul className="space-y-3">
                  {area.services.map((service) => (
                    <li
                      key={service}
                      className="flex items-start gap-3 text-sm text-[var(--slate)]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)] mt-1.5 shrink-0" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div className="bg-[var(--navy)] rounded-2xl p-12 text-center">
          <h2
            className="text-2xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Need legal guidance?
          </h2>
          <p className="text-white/50 mb-6 max-w-md mx-auto">
            Our attorneys are ready to discuss your situation and advise on the
            best path forward.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 text-sm font-semibold rounded-lg bg-[var(--gold)] text-[var(--navy)] hover:bg-[var(--gold-light)] transition-colors"
          >
            Request a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
