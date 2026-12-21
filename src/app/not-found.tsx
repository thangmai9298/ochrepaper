import Link from "next/link";
import { SILO_LIST } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-24 text-center sm:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-terracotta-dark">
        Error 404
      </p>
      <h1 className="mt-3 font-serif text-4xl font-semibold text-ink">
        This studio plate isn&apos;t in the archive
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-ink-muted">
        The page you requested may have moved. Browse one of our four studio
        silos below or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        <Link
          href="/"
          className="rounded-full bg-ink px-5 py-2 text-xs font-semibold text-paper transition hover:bg-terracotta-dark"
        >
          Back to Home
        </Link>
        {SILO_LIST.map((silo) => (
          <Link
            key={silo.slug}
            href={silo.path}
            className="rounded-full border border-border-strong bg-card px-4 py-2 text-xs font-medium text-ink transition hover:border-ochre"
          >
            {silo.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
