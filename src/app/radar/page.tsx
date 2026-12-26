import type { Metadata } from "next";
import { getLatestRadarFeed, getRadarArchiveDates } from "@/lib/radar";
import { RadarFeed } from "@/components/radar/RadarFeed";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: `Daily Radar | ${SITE_NAME}`,
  description:
    "Internal daily editorial radar tracking trending fine-art paper, pigment, and archival framing topics from Google News, Google Trends, and Reddit.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function RadarPage() {
  const feed = getLatestRadarFeed();
  const archiveDates = getRadarArchiveDates();

  return (
    <main className="mx-auto max-w-[1200px] px-5 py-10">
      <section className="paper-card p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="pill-control bg-signal-violet px-3 py-1 text-[10px] uppercase tracking-[0.08em] text-card-white">
            Internal Editorial Radar · noindex
          </span>
          {feed && (
            <span className="font-mono text-[11px] text-graphite">
              Last scan: {feed.scannedAt}
            </span>
          )}
        </div>

        <h1 className="type-display mt-5 text-ink">Daily Radar</h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-[1.53] text-graphite">
          Fresh daily leads collected from free public feeds (Google News RSS, Google Trends RSS,
          and Reddit top/hot discussions) across watercolor papers, pigments, printmaking, and
          archival wall art. Headlines, metrics, and links only—rewrite every chosen story into an
          original studio guide.
        </p>

        {feed && (
          <div className="mt-8 grid gap-4 border-t border-faint-line pt-6 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <p className="type-label uppercase text-graphite">Total Leads</p>
              <p className="mt-1 font-broadsheet text-[28px] text-ink">{feed.summary.total}</p>
            </div>
            <div>
              <p className="type-label uppercase text-graphite">Direct Press</p>
              <p className="mt-1 font-broadsheet text-[28px] text-ink">{feed.summary.bySource["direct-rss"] ?? 0}</p>
            </div>
            <div>
              <p className="type-label uppercase text-graphite">With Images</p>
              <p className="mt-1 font-broadsheet text-[28px] text-ink">{feed.summary.withImages ?? 0}</p>
            </div>
            <div>
              <p className="type-label uppercase text-graphite">Reddit Viral</p>
              <p className="mt-1 font-broadsheet text-[28px] text-ink">{feed.summary.bySource.reddit}</p>
            </div>
            <div>
              <p className="type-label uppercase text-graphite">News + Trends</p>
              <p className="mt-1 font-broadsheet text-[28px] text-ink">{feed.summary.bySource["google-news"] + feed.summary.bySource["google-trends"]}</p>
            </div>
          </div>
        )}

        {archiveDates.length > 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-faint-line pt-5">
            <span className="type-label uppercase text-graphite">Saved Briefs:</span>
            {archiveDates.slice(0, 7).map((d) => (
              <span
                key={d}
                className="pill-control border border-faint-line bg-banner-cream px-3 py-0.5 font-mono text-[11px] text-ink"
              >
                {d}.md
              </span>
            ))}
          </div>
        )}
      </section>

      <section className="mt-8">
        {feed ? (
          <RadarFeed items={feed.items} />
        ) : (
          <div className="paper-card p-10 text-center">
            <p className="font-broadsheet text-[20px] text-ink">
              No daily radar scan saved yet.
            </p>
            <p className="mt-2 font-mono text-[12px] text-graphite">
              Run <code className="bg-page-mist px-1.5 py-0.5">npm run radar:scan</code> to populate{" "}
              <code className="bg-page-mist px-1.5 py-0.5">content/daily-briefs/latest.json</code>.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
