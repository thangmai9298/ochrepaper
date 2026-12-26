import Link from "next/link";
import {
  AFFILIATE_DISCLOSURE_SHORT,
  SITE_DESCRIPTION,
  SITE_NAME,
  SILO_LIST,
} from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-faint-line bg-card-white pb-24">
      <div className="mx-auto max-w-[1200px] px-5 py-10">
        <div className="grid gap-8 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="font-broadsheet text-[22px] tracking-[0.1em] text-ink">
              {SITE_NAME}
            </p>
            <p className="mt-3 max-w-md text-[15px] leading-[1.53] text-graphite">
              {SITE_DESCRIPTION}
            </p>
            <p className="mt-4 max-w-lg border-l-2 border-hi-vis-yellow bg-banner-cream px-4 py-3 text-[12px] leading-relaxed text-ink">
              <strong className="font-medium">FTC Disclosure:</strong>{" "}
              {AFFILIATE_DISCLOSURE_SHORT}
            </p>
          </div>

          <div>
            <h2 className="type-label uppercase text-graphite">Studio Silos</h2>
            <ul className="mt-3 space-y-2 text-[15px]">
              {SILO_LIST.map((silo) => (
                <li key={silo.slug}>
                  <Link
                    href={silo.path}
                    className="text-ink transition hover:text-deep-iris"
                  >
                    {silo.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="type-label uppercase text-graphite">
              Colophon &amp; Policies
            </h2>
            <ul className="mt-3 space-y-2 text-[15px]">
              <li>
                <Link
                  href="/radar"
                  className="text-ink transition hover:text-deep-iris"
                >
                  Daily Radar
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-ink transition hover:text-deep-iris"
                >
                  About the Studio
                </Link>
              </li>
              <li>
                <Link
                  href="/affiliate-disclosure"
                  className="text-ink transition hover:text-deep-iris"
                >
                  Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy"
                  className="text-ink transition hover:text-deep-iris"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="deckle-divider my-8" />

        <div className="type-label flex flex-wrap items-center justify-between gap-3 text-graphite">
          <p>© {new Date().getFullYear()} {SITE_NAME}. All studio notes and original 2:3 print layouts reserved.</p>
          <p>US · UK · CA · AU Broadsheet Edition</p>
        </div>
      </div>
    </footer>
  );
}
