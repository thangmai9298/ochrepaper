"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { SITE_NAME, SITE_TAGLINE, SILO_LIST } from "@/lib/site";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-page-mist">
      {/* Top Partner Banner — 40px tall, Banner Cream #faead9 */}
      <div className="w-full bg-banner-cream">
        <div className="mx-auto grid min-h-[40px] max-w-[1200px] grid-cols-1 items-center gap-2 px-5 py-2 text-[11px] sm:grid-cols-3 sm:py-0">
          <Link
            href="/swatches"
            className="flex flex-col leading-tight transition hover:text-deep-iris sm:items-start"
          >
            <span className="font-medium text-ink">Color Trends &amp; Theory</span>
            <span className="text-graphite">Seasonal Palettes · Pigment Guides</span>
          </Link>
          <Link
            href="/shop"
            className="hidden flex-col leading-tight transition hover:text-deep-iris sm:flex sm:items-center"
          >
            <span className="font-medium text-ink">Art Styles &amp; Movements</span>
            <span className="text-graphite">Botanical · Minimalist · Modern</span>
          </Link>
          <Link
            href="/supplies"
            className="hidden flex-col leading-tight transition hover:text-deep-iris sm:flex sm:items-end"
          >
            <span className="font-medium text-ink">Painting Techniques</span>
            <span className="text-graphite">Watercolor · Gouache · Craft</span>
          </Link>
        </div>
      </div>

      {/* Centered Masthead — no top nav bar, hamburger on right */}
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-7 sm:py-9">
        <div className="w-9" aria-hidden="true" />

        <Link
          href="/"
          className="group flex flex-col items-center text-center text-ink"
          aria-label={`${SITE_NAME} home`}
        >
          <span className="font-broadsheet text-[28px] font-normal leading-none tracking-[0.14em] text-ink sm:text-[36px]">
            {SITE_NAME}
          </span>
          <span className="type-label mt-2 text-graphite">
            {SITE_TAGLINE}
          </span>
        </Link>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close studio directory" : "Open studio directory"}
          className="flex h-9 w-9 items-center justify-center rounded-[75px] text-ink transition hover:bg-card-white"
        >
          {menuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Minimal Flat Directory Drawer */}
      {menuOpen && (
        <nav
          aria-label="Studio directory"
          className="border-y border-faint-line bg-card-white"
        >
          <div className="mx-auto grid max-w-[1200px] gap-6 px-5 py-6 sm:grid-cols-2 md:grid-cols-3">
            {SILO_LIST.map((silo) => (
              <Link
                key={silo.slug}
                href={silo.path}
                onClick={() => setMenuOpen(false)}
                className="group flex flex-col border-l-2 border-transparent pl-3 transition hover:border-hi-vis-yellow"
              >
                <span className="font-broadsheet text-[15px] tracking-[0.06em] text-ink group-hover:text-deep-iris">
                  {silo.label}
                </span>
                <span className="mt-0.5 text-[12px] text-graphite">
                  {silo.eyebrow}
                </span>
              </Link>
            ))}
            <Link
              href="/radar"
              onClick={() => setMenuOpen(false)}
              className="group flex flex-col border-l-2 border-transparent pl-3 transition hover:border-hi-vis-yellow"
            >
              <span className="font-broadsheet text-[15px] tracking-[0.06em] text-ink group-hover:text-deep-iris">
                Daily Radar
              </span>
              <span className="mt-0.5 text-[12px] text-graphite">
                Trending News &amp; Rewrite Leads
              </span>
            </Link>
            <Link
              href="/about"
              onClick={() => setMenuOpen(false)}
              className="group flex flex-col border-l-2 border-transparent pl-3 transition hover:border-hi-vis-yellow"
            >
              <span className="font-broadsheet text-[15px] tracking-[0.06em] text-ink group-hover:text-deep-iris">
                About the Studio
              </span>
              <span className="mt-0.5 text-[12px] text-graphite">
                Materials &amp; Permanence Standards
              </span>
            </Link>
            <Link
              href="/affiliate-disclosure"
              onClick={() => setMenuOpen(false)}
              className="group flex flex-col border-l-2 border-transparent pl-3 transition hover:border-hi-vis-yellow"
            >
              <span className="font-broadsheet text-[15px] tracking-[0.06em] text-ink group-hover:text-deep-iris">
                Affiliate Disclosure
              </span>
              <span className="mt-0.5 text-[12px] text-graphite">
                FTC Partner Transparency
              </span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
