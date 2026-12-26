"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import type { RadarItem, RadarSource } from "@/lib/radar";
import { withBasePath } from "@/lib/site";

const SOURCE_TABS: { key: "all" | RadarSource; label: string }[] = [
  { key: "all", label: "All Sources" },
  { key: "direct-rss", label: "Direct Press" },
  { key: "reddit", label: "Reddit Viral" },
  { key: "google-news", label: "Google News" },
  { key: "google-trends", label: "Google Trends" },
];

const SILO_FILTERS = [
  { key: "all", label: "All Silos" },
  { key: "supplies", label: "Supplies" },
  { key: "swatches", label: "Swatches" },
  { key: "wall-art-guides", label: "Wall-Art Guides" },
  { key: "shop", label: "2:3 Shop" },
];

function formatShortDate(iso: string) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "Asia/Ho_Chi_Minh",
  }).format(d);
}

function buildCopyPrompt(item: RadarItem) {
  return [
    `# OchrePaper Rewrite Brief`,
    `- **Source Headline:** ${item.title}`,
    `- **Source:** ${item.sourceLabel} (${item.engagement.metric})`,
    `- **Reference URL:** ${item.url}`,
    `- **Target Silo:** /${item.suggestedSilo}`,
    `- **Rewrite Angle:** ${item.rewriteAngle}`,
    `- **Target Keywords:** ${item.keywords.join(", ")}`,
    `- **Requirements:** Original US/UK/CA/AU studio article, 140-160 char description, >=3 FAQs, paletteHex swatches, archival 2:3 print/frame tips, zero copied prose.`,
  ].join("\n");
}

export function RadarFeed({ items }: { items: RadarItem[] }) {
  const [sourceFilter, setSourceFilter] = useState<"all" | RadarSource>("all");
  const [siloFilter, setSiloFilter] = useState("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      if (sourceFilter !== "all" && item.source !== sourceFilter) return false;
      if (siloFilter !== "all" && item.suggestedSilo !== siloFilter) return false;
      return true;
    });
  }, [items, sourceFilter, siloFilter]);

  async function handleCopy(item: RadarItem) {
    try {
      await navigator.clipboard.writeText(buildCopyPrompt(item));
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 1800);
    } catch {
      setCopiedId(null);
    }
  }

  return (
    <div className="space-y-6">
      {/* Flat Filter Controls — 75px pill buttons matching It's Nice That broadsheet */}
      <div className="flex flex-col gap-4 border-y border-faint-line bg-card-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by source">
          {SOURCE_TABS.map((tab) => {
            const active = sourceFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSourceFilter(tab.key)}
                className={`pill-control cursor-pointer px-4 py-1.5 text-[12px] tracking-[0.04em] transition ${
                  active
                    ? "bg-signal-violet text-card-white"
                    : "border border-faint-line bg-page-mist text-ink hover:border-ink"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-2" aria-label="Filter by silo">
          {SILO_FILTERS.map((s) => {
            const active = siloFilter === s.key;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => setSiloFilter(s.key)}
                className={`pill-control cursor-pointer px-3 py-1 text-[11px] uppercase tracking-[0.06em] transition ${
                  active
                    ? "bg-ink text-card-white"
                    : "border border-faint-line bg-card-white text-graphite hover:border-ink hover:text-ink"
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="type-label flex items-center justify-between text-graphite">
        <span>Showing {filtered.length} of {items.length} curated leads</span>
        <span>Sorted by Hotness Score</span>
      </div>

      {/* Zero-radius Broadsheet Cards */}
      {filtered.length === 0 ? (
        <div className="paper-card p-10 text-center">
          <p className="font-broadsheet text-[18px] tracking-[0.06em] text-ink">
            No leads match this filter combination.
          </p>
          <p className="mt-2 text-[14px] text-graphite">
            Reset source or silo filters to view all collected headlines.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filtered.map((item) => (
            <article key={item.id} className="paper-card flex flex-col p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-faint-line pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="pill-control bg-page-mist px-2.5 py-0.5 font-mono text-[11px] text-ink">
                    {item.sourceLabel}
                  </span>
                  <span
                    className={`pill-control px-2.5 py-0.5 text-[10px] uppercase tracking-[0.06em] ${
                      item.relevance === "niche-match"
                        ? "bg-hi-vis-yellow text-ink"
                        : "border border-faint-line text-graphite"
                    }`}
                  >
                    {item.relevance === "niche-match" ? "Niche Match" : "Macro Trend"}
                  </span>
                </div>
                <span className="font-mono text-[12px] font-medium text-ink">
                  {item.hotScore}/100
                </span>
              </div>

              {item.imageUrl && (
                <a
                  href={item.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="mt-4 block overflow-hidden border border-faint-line bg-page-mist"
                >
                  <img
                    src={withBasePath(item.imageUrl)}
                    alt={item.title}
                    loading="lazy"
                    className="aspect-[16/9] w-full object-cover transition duration-300 hover:opacity-90"
                  />
                </a>
              )}

              <h2 className="mt-4 font-broadsheet text-[19px] leading-[1.3] tracking-[0.03em] text-ink">
                <a
                  href={item.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="hover:text-deep-iris"
                >
                  {item.title}
                </a>
              </h2>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] text-graphite">
                <span>{item.engagement.metric}</span>
                <span>·</span>
                <span>{formatShortDate(item.publishedAt)}</span>
                <span>·</span>
                <Link
                  href={`/${item.suggestedSilo}`}
                  className="text-deep-iris underline underline-offset-2"
                >
                  /{item.suggestedSilo}
                </Link>
              </div>

              <p className="mt-4 border-l-2 border-hi-vis-yellow bg-banner-cream px-3.5 py-2.5 text-[13px] leading-[1.5] text-ink">
                <span className="font-medium">Rewrite Angle: </span>
                {item.rewriteAngle}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {item.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="border border-faint-line bg-page-mist px-2 py-0.5 font-mono text-[10px] text-graphite"
                  >
                    {kw}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                <a
                  href={item.url}
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[12px] font-medium text-ink underline underline-offset-4 hover:text-deep-iris"
                >
                  Original Source
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  className="pill-control inline-flex cursor-pointer items-center gap-1.5 bg-ink px-4 py-1.5 text-[11px] uppercase tracking-[0.06em] text-card-white transition hover:bg-signal-violet"
                >
                  {copiedId === item.id ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied Brief
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Brief
                    </>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
