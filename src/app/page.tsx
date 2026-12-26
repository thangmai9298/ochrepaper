import Link from "next/link";
import { getAllArticles } from "@/lib/content";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  SILOS,
  formatDisplayDate,
  withBasePath,
} from "@/lib/site";
import { buildMetadata, buildWebsiteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleCard } from "@/components/article/ArticleCard";

export const metadata = buildMetadata({
  title: `${SITE_NAME} — ${SITE_TAGLINE}`,
  description: SITE_DESCRIPTION,
  path: "/",
});

const TRIPTYCH_GROUNDS = ["#8147ff", "#1e6091", "#6b7b3c"];

export default function HomePage() {
  const articles = getAllArticles();
  const latestUpdatedAt = articles.reduce(
    (max, a) => (a.frontmatter.updatedAt > max ? a.frontmatter.updatedAt : max),
    articles[0]?.frontmatter.updatedAt || "2026-12-26"
  );
  const feedItems = articles.slice(0, 3);
  const triptychItems = [
    articles.find((a) => a.slug === "digital-painting-vs-traditional-watercolor-color-workflow") || articles[0],
    articles.find((a) => a.slug === "yellow-ochre-py43-vs-raw-sienna-pigment-guide") || articles[1],
    articles.find((a) => a.slug === "modern-vs-contemporary-painting-styles-visual-guide") || articles[2],
  ].filter(Boolean);
  const featured =
    articles.find((a) => a.slug === "arches-vs-fabriano-artistico-watercolor-paper") ||
    articles[0];

  return (
    <>
      <JsonLd data={buildWebsiteJsonLd()} />

      {/* 1. Art & Color Feed — Horizontal 3-column strip with square 0px thumbs */}
      <section className="mx-auto max-w-[1200px] px-5 pb-10 pt-2">
        <div className="flex items-center justify-between border-t border-faint-line py-2.5">
          <div className="flex flex-wrap items-baseline gap-3">
            <p className="font-broadsheet text-[13px] font-medium tracking-[0.06em] text-ink">
              Art &amp; Color Feed
            </p>
            <span className="type-label text-graphite">
              Refreshed {formatDisplayDate(latestUpdatedAt)}
            </span>
          </div>
          <Link
            href="/supplies"
            className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.04em] text-ink transition hover:text-deep-iris"
          >
            <span>Explore All</span>
            <span className="h-2.5 w-2.5 bg-ink" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-3 grid gap-5 md:grid-cols-3">
          {feedItems.map((item, idx) => (
            <Link
              key={`${item.silo}-${item.slug}`}
              href={item.urlPath}
              className="group flex items-start gap-2.5 border-b border-faint-line pb-4 md:border-b-0 md:pb-0"
            >
              <div className="h-[72px] w-[72px] shrink-0 overflow-hidden bg-card-white">
                <img
                  src={withBasePath(item.frontmatter.featuredImage)}
                  alt={item.frontmatter.featuredImageAlt || item.frontmatter.title}
                  width={72}
                  height={72}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h2 className="text-[15px] font-medium leading-[1.3] tracking-[0.08px] text-ink transition group-hover:text-deep-iris">
                  {item.frontmatter.title}
                </h2>
                <p className="type-label mt-1 text-graphite">
                  {SILOS[item.silo].shortLabel}
                </p>
              </div>
              <span className="type-label shrink-0 font-mono text-ash">
                0{idx + 1}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Editorial Feature Triptych — Full-bleed edge-to-edge saturated panels, ZERO gaps/text */}
      <section aria-label="Featured studio triptych" className="w-full">
        <div className="grid grid-cols-1 gap-0 md:grid-cols-3">
          {triptychItems.map((item, idx) => (
            <Link
              key={`triptych-${item.slug}`}
              href={item.urlPath}
              className="group flex items-center justify-center p-8 sm:p-12 md:p-14"
              style={{ backgroundColor: TRIPTYCH_GROUNDS[idx % TRIPTYCH_GROUNDS.length] }}
              aria-label={item.frontmatter.title}
            >
              <div className="w-full max-w-[270px] overflow-hidden bg-card-white transition duration-300 group-hover:scale-[1.02]">
                <img
                  src={withBasePath(item.frontmatter.featuredImage)}
                  alt={item.frontmatter.featuredImageAlt || item.frontmatter.title}
                  width={800}
                  height={1200}
                  className="aspect-[2/3] w-full object-cover"
                  fetchPriority={idx === 0 ? "high" : undefined}
                />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Article (Large Title Block) — 2 columns, 40px wide-tracked left */}
      {featured && (
        <section className="mx-auto max-w-[1200px] px-5 py-10 sm:py-12">
          <div className="grid gap-6 border-b border-faint-line pb-10 md:grid-cols-[1.25fr_0.75fr] md:items-start">
            <div>
              <Link href={featured.urlPath} className="group block">
                <h1 className="type-display text-ink transition group-hover:text-deep-iris">
                  {featured.frontmatter.title}
                </h1>
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              <p className="text-[15px] leading-[1.53] tracking-[0.08px] text-ink">
                {featured.frontmatter.description}
              </p>
              <p className="type-label text-graphite">
                Updated {formatDisplayDate(featured.frontmatter.updatedAt)}
              </p>
              <div className="mt-1 flex flex-wrap gap-2">
                <Link
                  href={SILOS[featured.silo].path}
                  className="rounded-[75px] border-l-2 border-l-hi-vis-yellow bg-transparent px-2.5 py-1 text-[11px] tracking-[0.33px] text-ink transition hover:text-deep-iris"
                >
                  {SILOS[featured.silo].label}
                </Link>
                {featured.frontmatter.tags.slice(0, 2).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-[75px] border border-faint-line bg-transparent px-2.5 py-1 text-[11px] tracking-[0.33px] text-graphite"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Article Card Grid (3-Column, 0px thumbs directly on #f0efef) */}
      <section className="mx-auto max-w-[1200px] px-5 pb-12">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 className="type-heading text-ink">Journal &amp; Essays</h2>
          <span className="type-label text-graphite">
            {articles.length} art essays
          </span>
        </div>

        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={`${article.silo}-${article.slug}`} article={article} />
          ))}
        </div>
      </section>
    </>
  );
}
