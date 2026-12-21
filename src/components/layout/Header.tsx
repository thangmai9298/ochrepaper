import Link from "next/link";
import { SITE_NAME, SILO_LIST } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-paper bg-paper/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link
          href="/"
          className="group inline-flex items-center gap-2.5 text-ink"
          aria-label={`${SITE_NAME} home`}
        >
          <span
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-strong bg-card shadow-xs transition group-hover:border-ochre"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect x="4" y="3" width="16" height="18" rx="2" fill="#E8DCC8" stroke="#2C221E" strokeWidth="1.4" />
              <circle cx="12" cy="11" r="4.5" fill="#C68B3C" />
              <path d="M7 18.2C9 15.2 15 15.2 17 18.2" fill="#A44A3F" />
            </svg>
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl font-semibold tracking-tight text-ink">
              {SITE_NAME}
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-ochre-dark">
              Studio &amp; Pigment Journal
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 md:flex"
        >
          {SILO_LIST.map((silo) => (
            <Link
              key={silo.slug}
              href={silo.path}
              className="rounded-full px-3.5 py-1.5 text-sm font-medium text-ink-muted transition hover:bg-subtle hover:text-ink"
            >
              {silo.label}
            </Link>
          ))}
          <Link
            href="/about"
            className="ml-1 rounded-full border border-border-paper bg-card px-3.5 py-1.5 text-sm font-medium text-ink transition hover:border-ochre"
          >
            About
          </Link>
        </nav>

        <Link
          href="/shop"
          className="inline-flex items-center rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-paper transition hover:bg-terracotta-dark md:hidden"
        >
          Print Shop
        </Link>
      </div>

      {/* Compact mobile silo strip */}
      <nav
        aria-label="Mobile silo navigation"
        className="flex items-center gap-2 overflow-x-auto border-t border-border-paper/70 px-5 py-2 md:hidden"
      >
        {SILO_LIST.map((silo) => (
          <Link
            key={silo.slug}
            href={silo.path}
            className="whitespace-nowrap rounded-full border border-border-paper bg-card px-3 py-1 text-xs font-medium text-ink"
          >
            {silo.shortLabel}
          </Link>
        ))}
        <Link
          href="/about"
          className="whitespace-nowrap rounded-full border border-border-paper bg-card px-3 py-1 text-xs font-medium text-ink-muted"
        >
          About
        </Link>
      </nav>
    </header>
  );
}
