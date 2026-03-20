import Link from "next/link";
import { buildMeta } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = buildMeta({
  title: "Case Results",
  description:
    "Representative case results from Sterling & Hart. All cases are fictional and for demonstration purposes only.",
  path: "/results",
});

const CASES = [
  {
    category: "Business Litigation",
    result: "Favorable Settlement",
    title: "Commercial Lease Dispute — Multi-Tenant Office Complex",
    summary:
      "Represented a property management company in a dispute with a commercial tenant over lease termination provisions. Negotiated a settlement that preserved the client\u2019s revenue stream while allowing an orderly tenant transition.",
    amount: "$2.4M settlement",
  },
  {
    category: "Business Litigation",
    result: "Case Dismissed",
    title: "Breach of Fiduciary Duty Claim — Technology Startup",
    summary:
      "Defended a startup\u2019s board of directors against claims of breach of fiduciary duty brought by a minority shareholder. Successfully moved for dismissal on all counts.",
    amount: "Full dismissal",
  },
  {
    category: "Real Estate Law",
    result: "Transaction Closed",
    title: "Mixed-Use Development Acquisition — Downtown District",
    summary:
      "Guided a real estate investment group through the acquisition of a 12-story mixed-use development, including due diligence, financing negotiations, and zoning variance approvals.",
    amount: "$18M transaction",
  },
  {
    category: "Employment Law",
    result: "Favorable Verdict",
    title: "Wrongful Termination Defense — Manufacturing Company",
    summary:
      "Successfully defended a manufacturing employer against wrongful termination claims brought by a former senior manager. The jury returned a verdict in favor of our client on all counts.",
    amount: "Defense verdict",
  },
  {
    category: "Employment Law",
    result: "Favorable Settlement",
    title: "Non-Compete Enforcement — Financial Services Firm",
    summary:
      "Obtained a temporary restraining order and preliminary injunction enforcing a non-compete agreement against a departing executive, followed by a favorable settlement.",
    amount: "Injunction + settlement",
  },
  {
    category: "Estate Planning",
    result: "Estate Resolved",
    title: "Complex Estate Administration — Multi-State Assets",
    summary:
      "Administered a complex estate involving real property in three states, business interests, and charitable bequests. Coordinated with tax counsel to minimize estate tax liability and ensure timely distribution.",
    amount: "$6.2M estate",
  },
];

export default function ResultsPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-[var(--navy)] text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[2px] bg-[var(--gold)]" />
            <span className="text-xs font-medium tracking-wider uppercase text-[var(--gold)]">
              Track record
            </span>
          </div>
          <h1
            className="text-4xl sm:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Case Results
          </h1>
          <p className="text-lg text-white/60 max-w-xl">
            Representative matters handled by our attorneys. Every case
            below is fictional and presented for demonstration purposes only.
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="max-w-6xl mx-auto px-6 pt-10">
        <div className="bg-[var(--gold-dim)] border border-[var(--gold)]/20 rounded-lg px-6 py-4">
          <p className="text-sm text-[var(--navy)] leading-relaxed">
            <span className="font-semibold">[DEMO NOTICE]</span> All case
            descriptions, outcomes, and dollar amounts on this page are
            entirely fictional. They are presented solely to demonstrate how a
            law firm website might display representative results. No real
            cases, clients, or outcomes are referenced.
          </p>
        </div>
      </section>

      {/* Cases */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="space-y-6">
          {CASES.map((c, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-[var(--border)] p-6 sm:p-8 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--navy)] text-white">
                    {c.category}
                  </span>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--gold-dim)] text-[var(--gold)]">
                    {c.result}
                  </span>
                </div>
                <span
                  className="text-lg font-bold text-[var(--navy)]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {c.amount}
                </span>
              </div>
              <h3
                className="text-lg font-bold text-[var(--navy)] mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {c.title}
              </h3>
              <p className="text-[var(--slate)] leading-relaxed text-sm">
                {c.summary}
              </p>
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
            Have a case to discuss?
          </h2>
          <p className="text-white/50 mb-6 max-w-md mx-auto">
            Every situation is unique. Let us review yours and outline your
            options.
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
