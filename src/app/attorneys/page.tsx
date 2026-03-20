import Link from "next/link";
import { buildMeta } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = buildMeta({
  title: "Our Attorneys",
  description:
    "Meet the attorneys of Sterling & Hart — experienced legal professionals serving Charlotte, NC.",
  path: "/attorneys",
});

const ATTORNEYS = [
  {
    name: "Margaret Sterling",
    title: "Founding Partner",
    focus: "Business Litigation",
    bio: "Margaret founded Sterling & Hart with a vision of providing Fortune-500-level legal strategy to mid-market companies. She has led the firm\u2019s litigation practice for over 20 years, handling complex commercial disputes, shareholder conflicts, and high-stakes breach-of-contract cases.",
    education: "J.D., Duke University School of Law",
    barAdmissions: ["North Carolina", "South Carolina"],
  },
  {
    name: "Thomas Hart",
    title: "Founding Partner",
    focus: "Real Estate Law",
    bio: "Thomas brings deep expertise in commercial real estate transactions and land use law. He advises developers, institutional investors, and municipalities on acquisitions, zoning matters, and construction disputes. His practice spans both transactional and litigation work.",
    education: "J.D., University of Virginia School of Law",
    barAdmissions: ["North Carolina", "Virginia"],
  },
  {
    name: "Rachel Dominguez",
    title: "Senior Associate",
    focus: "Employment Law",
    bio: "Rachel represents both employers and employees in workplace disputes. She counsels companies on compliance with federal and state employment laws, drafts employment agreements, and handles discrimination, wrongful termination, and wage claims.",
    education: "J.D., Wake Forest University School of Law",
    barAdmissions: ["North Carolina"],
  },
  {
    name: "James Whitfield",
    title: "Associate",
    focus: "Estate Planning",
    bio: "James helps individuals and families protect their assets through comprehensive estate plans. He drafts wills and trusts, advises on tax-efficient wealth transfer strategies, and guides clients through probate and estate administration.",
    education: "J.D., University of North Carolina School of Law",
    barAdmissions: ["North Carolina"],
  },
];

export default function AttorneysPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-[var(--navy)] text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[2px] bg-[var(--gold)]" />
            <span className="text-xs font-medium tracking-wider uppercase text-[var(--gold)]">
              Our team
            </span>
          </div>
          <h1
            className="text-4xl sm:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Our Attorneys
          </h1>
          <p className="text-lg text-white/60 max-w-xl">
            Every attorney at Sterling &amp; Hart brings specialized expertise
            and a commitment to achieving the best possible outcome for our
            clients.
          </p>
        </div>
      </section>

      {/* Attorney Profiles */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="space-y-12">
          {ATTORNEYS.map((attorney) => (
            <div
              key={attorney.name}
              className="bg-white rounded-xl border border-[var(--border)] overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr]">
                {/* Photo placeholder */}
                <div className="bg-[var(--navy)] flex items-center justify-center p-8 lg:p-0 lg:min-h-[320px]">
                  <div className="w-32 h-32 lg:w-40 lg:h-40 rounded-full bg-[var(--navy-light)] border-2 border-[var(--gold)]/20 flex items-center justify-center">
                    <span
                      className="text-3xl font-bold text-white/20"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {attorney.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-1">
                    <h2
                      className="text-xl font-bold text-[var(--navy)]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {attorney.name}
                    </h2>
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[var(--gold-dim)] text-[var(--gold)] w-fit">
                      {attorney.title}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--gold)] font-medium mb-4">
                    {attorney.focus}
                  </p>
                  <p className="text-[var(--slate)] leading-relaxed mb-6">
                    {attorney.bio}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-semibold text-[var(--navy)] mb-1">Education</p>
                      <p className="text-[var(--slate)]">{attorney.education}</p>
                    </div>
                    <div>
                      <p className="font-semibold text-[var(--navy)] mb-1">Bar Admissions</p>
                      <p className="text-[var(--slate)]">
                        {attorney.barAdmissions.join(", ")}
                      </p>
                    </div>
                  </div>
                </div>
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
            Work with our team
          </h2>
          <p className="text-white/50 mb-6 max-w-md mx-auto">
            Schedule a consultation and we&apos;ll connect you with the
            attorney best suited to your needs.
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
