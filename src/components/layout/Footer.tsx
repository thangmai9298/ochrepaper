import Link from "next/link";
import {
  AFFILIATE_DISCLOSURE_SHORT,
  SITE_DESCRIPTION,
  SITE_NAME,
  SILO_LIST,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-20 border-t border-border-paper bg-[#EDE5D8]">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.6fr_1fr_1fr]">
          <div>
            <p className="font-serif text-2xl font-semibold text-ink">
              {SITE_NAME}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-muted">
              {SITE_DESCRIPTION}
            </p>
            <p className="mt-4 max-w-lg rounded-xl border border-border-strong/60 bg-card/80 p-3.5 text-xs leading-relaxed text-ink-muted">
              <strong className="text-ink">FTC Disclosure:</strong>{" "}
              {AFFILIATE_DISCLOSURE_SHORT}
            </p>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ochre-dark">
              Studio Silos
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SILO_LIST.map((silo) => (
                <li key={silo.slug}>
                  <Link
                    href={silo.path}
                    className="text-ink-muted transition hover:text-ink hover:underline"
                  >
                    {silo.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.14em] text-ochre-dark">
              Colophon &amp; Policies
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/about"
                  className="text-ink-muted transition hover:text-ink hover:underline"
                >
                  About the Studio
                </Link>
              </li>
              <li>
                <Link
                  href="/affiliate-disclosure"
                  className="text-ink-muted transition hover:text-ink hover:underline"
                >
                  Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-ink-muted transition hover:text-ink hover:underline"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="deckle-divider my-8" />

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All studio notes and original 2:3 print layouts reserved.</p>
          <p className="font-mono text-[11px]">
            US · UK · CA · AU Editorial Edition
          </p>
        </div>
      </div>
    </footer>
  );
}
