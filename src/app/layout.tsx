import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import DemoBanner from "@/components/DemoBanner";
import { buildMeta } from "@/lib/seo";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = buildMeta({
  title: "Attorneys at Law",
  description:
    "Sterling & Hart — Corporate law firm providing legal counsel in business litigation, real estate, employment, and estate planning. A demo project by SMVE Web Dev.",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geist.variable} ${playfair.variable} font-sans antialiased`}
      >
        <DemoBanner />
        <Nav />
        <main>{children}</main>

        <footer className="bg-[var(--navy)] text-white py-16 mt-20">
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div>
                <p
                  className="text-xl font-bold tracking-tight mb-4"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  STERLING<span className="text-[var(--gold)]">&amp;</span>HART
                </p>
                <p className="text-sm text-white/50 leading-relaxed">
                  Trusted legal counsel for businesses and individuals.
                  Committed to achieving the best outcomes for our clients.
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/70">
                  Practice Areas
                </p>
                <div className="space-y-2 text-sm text-white/50">
                  <a href="/practice-areas" className="block hover:text-[var(--gold)] transition-colors">Business Litigation</a>
                  <a href="/practice-areas" className="block hover:text-[var(--gold)] transition-colors">Real Estate Law</a>
                  <a href="/practice-areas" className="block hover:text-[var(--gold)] transition-colors">Employment Law</a>
                  <a href="/practice-areas" className="block hover:text-[var(--gold)] transition-colors">Estate Planning</a>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/70">
                  Office Hours
                </p>
                <div className="space-y-2 text-sm text-white/50">
                  <p>Mon-Fri: 8:30 AM - 6:00 PM</p>
                  <p>Saturday: By appointment</p>
                  <p>Sunday: Closed</p>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider mb-4 text-white/70">
                  Location
                </p>
                <div className="text-sm text-white/50 space-y-2">
                  <p>500 Commerce Tower, Suite 1200</p>
                  <p>Charlotte, NC 28202</p>
                </div>
              </div>
            </div>

            <div className="accent-bar mb-6" />
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-white/40">
              <p>&copy; {new Date().getFullYear()} Sterling &amp; Hart LLP. All rights reserved.</p>
              <p>
                [DEMO] Built by{" "}
                <a
                  href="https://smve.cloud"
                  className="text-[var(--gold)] underline hover:text-[var(--gold-light)] transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  SMVE Web Dev
                </a>{" "}
                as a portfolio piece.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
