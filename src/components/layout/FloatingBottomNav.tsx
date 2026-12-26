"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, X } from "lucide-react";
import { SILO_LIST } from "@/lib/site";

export interface SearchEntry {
  title: string;
  description: string;
  urlPath: string;
  siloLabel: string;
}

interface FloatingBottomNavProps {
  entries: SearchEntry[];
}

export function FloatingBottomNav({ entries }: FloatingBottomNavProps) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 6);
    return entries.filter(
      (entry) =>
        entry.title.toLowerCase().includes(q) ||
        entry.description.toLowerCase().includes(q) ||
        entry.siloLabel.toLowerCase().includes(q)
    );
  }, [entries, query]);

  return (
    <>
      {/* Flat Instant Search Panel */}
      {searchOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Search OchrePaper"
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/35 p-4 sm:items-center"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl border border-faint-line bg-card-white p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 border-b border-faint-line pb-3">
              <div className="flex flex-1 items-center gap-2.5">
                <Search className="h-4 w-4 text-graphite" aria-hidden="true" />
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search art styles, color trends, painting techniques…"
                  className="w-full bg-transparent text-[15px] text-ink placeholder:text-ash focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="flex h-8 w-8 items-center justify-center rounded-[75px] text-ink hover:bg-page-mist"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <ul className="mt-3 max-h-[320px] divide-y divide-faint-line overflow-y-auto">
              {results.length === 0 ? (
                <li className="py-6 text-center text-[13px] text-graphite">
                  No studio notes matched &ldquo;{query}&rdquo;.
                </li>
              ) : (
                results.map((entry) => (
                  <li key={entry.urlPath}>
                    <Link
                      href={entry.urlPath}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-baseline justify-between gap-4 py-3 transition hover:bg-page-mist"
                    >
                      <span className="text-[15px] font-medium text-ink">
                        {entry.title}
                      </span>
                      <span className="type-label shrink-0 text-graphite">
                        {entry.siloLabel}
                      </span>
                    </Link>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      )}

      {/* Floating Bottom Pill Nav Bar — Signature 75px pill, ZERO shadow */}
      <nav
        aria-label="Floating studio navigation"
        className="fixed bottom-4 left-1/2 z-40 flex max-w-[96vw] -translate-x-1/2 items-center gap-0.5 rounded-[75px] border border-faint-line bg-card-white p-1 sm:p-1.5"
      >
        <div className="flex items-center">
          {SILO_LIST.map((silo, idx) => {
            const active = pathname === silo.path || pathname.startsWith(`${silo.path}/`);
            const mobileLabel =
              silo.slug === "supplies"
                ? "Craft"
                : silo.slug === "swatches"
                ? "Color"
                : silo.slug === "wall-art-guides"
                ? "Critique"
                : "Styles";
            return (
              <span key={silo.slug} className="inline-flex items-center">
                {idx > 0 && (
                  <span
                    className="hidden select-none text-[13px] text-ash sm:inline"
                    aria-hidden="true"
                  >
                    ·
                  </span>
                )}
                <Link
                  href={silo.path}
                  className={`whitespace-nowrap rounded-[75px] px-2.5 py-2 text-[12px] tracking-[0.2px] transition sm:px-3.5 sm:text-[13px] sm:tracking-[0.33px] ${
                    active
                      ? "font-medium text-deep-iris"
                      : "text-ink hover:text-deep-iris"
                  }`}
                >
                  <span className="sm:hidden">{mobileLabel}</span>
                  <span className="hidden sm:inline">{silo.shortLabel}</span>
                </Link>
              </span>
            );
          })}
        </div>

        {/* The ONLY filled Signal Violet button in the system */}
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="ml-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-[75px] bg-signal-violet px-3 py-2 text-[12px] font-normal tracking-[0.2px] text-card-white transition hover:bg-deep-iris sm:ml-1 sm:px-5 sm:text-[13px] sm:tracking-[0.33px]"
        >
          <Search className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
          <span className="sr-only sm:not-sr-only">Search</span>
        </button>
      </nav>
    </>
  );
}
