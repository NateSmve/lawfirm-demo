"use client";

import { useState } from "react";

const PRACTICE_OPTIONS = [
  "Business Litigation",
  "Real Estate Law",
  "Employment Law",
  "Estate Planning",
  "Not sure — need guidance",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div>
      {/* Header */}
      <section className="bg-[var(--navy)] text-white">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[2px] bg-[var(--gold)]" />
            <span className="text-xs font-medium tracking-wider uppercase text-[var(--gold)]">
              Get in touch
            </span>
          </div>
          <h1
            className="text-4xl sm:text-5xl font-bold mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Request a Consultation
          </h1>
          <p className="text-lg text-white/60 max-w-xl">
            Tell us about your situation and we&apos;ll connect you with the
            right attorney. Initial consultations are complimentary.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-16">
          {/* Form */}
          <div className="bg-white rounded-xl border border-[var(--border)] p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[var(--gold-dim)] flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-[var(--gold)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2
                  className="text-2xl font-bold text-[var(--navy)] mb-3"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Request received
                </h2>
                <p className="text-[var(--slate)] max-w-md mx-auto">
                  [DEMO] This is a portfolio demonstration. In a real
                  implementation, this form would send an email to the firm and
                  the client would receive a confirmation.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-[var(--navy)] mb-2">
                      First name
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-[var(--border)] text-sm text-[var(--navy)] placeholder:text-[var(--slate-light)] focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] outline-none transition-colors"
                      placeholder="Jane"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-[var(--navy)] mb-2">
                      Last name
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-[var(--border)] text-sm text-[var(--navy)] placeholder:text-[var(--slate-light)] focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] outline-none transition-colors"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-[var(--navy)] mb-2">
                    Email address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[var(--border)] text-sm text-[var(--navy)] placeholder:text-[var(--slate-light)] focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] outline-none transition-colors"
                    placeholder="jane@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-[var(--navy)] mb-2">
                    Phone number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-4 py-3 rounded-lg border border-[var(--border)] text-sm text-[var(--navy)] placeholder:text-[var(--slate-light)] focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] outline-none transition-colors"
                    placeholder="(555) 123-4567"
                  />
                </div>

                <div>
                  <label htmlFor="practiceArea" className="block text-sm font-medium text-[var(--navy)] mb-2">
                    Practice area
                  </label>
                  <select
                    id="practiceArea"
                    name="practiceArea"
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[var(--border)] text-sm text-[var(--navy)] focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] outline-none transition-colors bg-white"
                  >
                    <option value="">Select a practice area</option>
                    {PRACTICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-[var(--navy)] mb-2">
                    Brief description of your matter
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    rows={5}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-[var(--border)] text-sm text-[var(--navy)] placeholder:text-[var(--slate-light)] focus:border-[var(--gold)] focus:ring-1 focus:ring-[var(--gold)] outline-none transition-colors resize-none"
                    placeholder="Please provide a brief overview of your legal matter..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold rounded-lg bg-[var(--navy)] text-white hover:bg-[var(--navy-light)] transition-colors"
                >
                  Submit Consultation Request
                </button>

                <p className="text-xs text-[var(--slate-light)]">
                  [DEMO] This form does not send real data. It is a portfolio
                  demonstration by SMVE Web Dev.
                </p>
              </form>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-white rounded-xl border border-[var(--border)] p-6">
              <h3
                className="text-lg font-bold text-[var(--navy)] mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Office Information
              </h3>
              <div className="space-y-4 text-sm text-[var(--slate)]">
                <div>
                  <p className="font-semibold text-[var(--navy)] mb-1">Address</p>
                  <p>500 Commerce Tower, Suite 1200</p>
                  <p>Charlotte, NC 28202</p>
                </div>
                <div>
                  <p className="font-semibold text-[var(--navy)] mb-1">Hours</p>
                  <p>Monday - Friday: 8:30 AM - 6:00 PM</p>
                  <p>Saturday: By appointment</p>
                </div>
              </div>
            </div>

            <div className="bg-[var(--gold-dim)] rounded-xl border border-[var(--gold)]/20 p-6">
              <h3
                className="text-lg font-bold text-[var(--navy)] mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                What to expect
              </h3>
              <ul className="space-y-3 text-sm text-[var(--navy)]/70">
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[var(--gold)] text-white text-xs flex items-center justify-center shrink-0 mt-0.5 font-semibold">1</span>
                  Submit your consultation request
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[var(--gold)] text-white text-xs flex items-center justify-center shrink-0 mt-0.5 font-semibold">2</span>
                  An attorney reviews your information
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[var(--gold)] text-white text-xs flex items-center justify-center shrink-0 mt-0.5 font-semibold">3</span>
                  We schedule a call to discuss your matter
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[var(--gold)] text-white text-xs flex items-center justify-center shrink-0 mt-0.5 font-semibold">4</span>
                  You receive a tailored assessment
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
