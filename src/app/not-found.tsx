import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-32 text-center">
      <p
        className="text-8xl font-bold text-[var(--border)] mb-4"
        style={{ fontFamily: "var(--font-display)" }}
      >
        404
      </p>
      <h1
        className="text-2xl font-bold text-[var(--navy)] mb-4"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Page not found
      </h1>
      <p className="text-[var(--slate)] mb-8">
        Sorry, we couldn&apos;t find the page you&apos;re looking for.
      </p>
      <Link
        href="/"
        className="inline-block px-8 py-3 text-sm font-semibold rounded-lg bg-[var(--navy)] text-white hover:bg-[var(--navy-light)] transition-colors"
      >
        Back to Sterling &amp; Hart
      </Link>
    </div>
  );
}
