import Link from "next/link";
import { ArrowRight, Layers, Palette, Ruler, Sparkles } from "lucide-react";
import { getAllArticles } from "@/lib/content";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SILO_LIST } from "@/lib/site";
import { buildMetadata, buildWebsiteJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleCard } from "@/components/article/ArticleCard";

export const metadata = buildMetadata({
  title: `${SITE_NAME} — ${SITE_TAGLINE}`,
  description: SITE_DESCRIPTION,
  path: "/",
});

const SILO_ICONS = {
  supplies: Layers,
  swatches: Palette,
  "wall-art-guides": Ruler,
  shop: Sparkles,
};

export default function HomePage() {
  const articles = getAllArticles();
  const featured = articles.find(
    (a) => a.slug === "warm-ochre-terracotta-botanical-2x3-prints"
  ) || articles[0];
  const secondaryFeatured = articles.find(
    (a) => a.slug === "yellow-ochre-py43-vs-raw-sienna-pigment-guide"
  ) || articles[1];

  return (
    <>
      <JsonLd data={buildWebsiteJsonLd()} />

      {/* Editorial Studio Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-8 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-ochre/40 bg-card px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ochre-dark">
              <span className="h-2 w-2 rounded-full bg-terracotta" aria-hidden="true" />
              Independent Fine-Art &amp; Studio Journal
            </p>

            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ink sm:text-6xl">
              Earth pigments, cotton papers &amp; quiet{" "}
              <span className="italic text-terracotta-dark">2:3 prints</span>.
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Tested archival studio supplies, verified Color Index swatches
              (PY43, PBr7, PR101), and US/UK/CA/AU framing guides crafted for
              artists and collectors who care how paper holds light.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/swatches"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition hover:bg-terracotta-dark"
              >
                Explore Pigment Swatches
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 rounded-full border border-border-strong bg-card px-6 py-3 text-sm font-semibold text-ink transition hover:border-ochre"
              >
                Browse 2:3 Print Shop
              </Link>
            </div>

            {/* Signature Palette Legend */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-border-paper pt-5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                House Palette:
              </span>
              {[
                { name: "Paper Ground", hex: "#F5EFE6" },
                { name: "Yellow Ochre", hex: "#C68B3C" },
                { name: "Terracotta", hex: "#A44A3F" },
                { name: "Studio Ink", hex: "#2C221E" },
              ].map((swatch) => (
                <div key={swatch.hex} className="inline-flex items-center gap-1.5">
                  <span
                    className="h-4 w-4 rounded-full border border-ink/20"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="text-xs text-ink">{swatch.name}</span>
                  <span className="font-mono text-[10px] text-ink-muted">
                    {swatch.hex}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Vertical 2:3 Diptych Preview */}
          <div className="grid grid-cols-2 gap-4">
            {featured && (
              <Link
                href={featured.urlPath}
                className="paper-card group block overflow-hidden rounded-2xl p-2.5 transition hover:-translate-y-1 hover:border-ochre"
              >
                <div className="aspect-[2/3] overflow-hidden rounded-xl">
                  <img
                    src={featured.frontmatter.featuredImage}
                    alt={featured.frontmatter.featuredImageAlt || featured.frontmatter.title}
                    width={800}
                    height={1200}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    fetchPriority="high"
                  />
                </div>
                <p className="mt-2.5 px-1 font-mono text-[10px] uppercase tracking-wider text-ochre-dark">
                  Plate 01 · 2:3 Shop
                </p>
              </Link>
            )}
            {secondaryFeatured && (
              <Link
                href={secondaryFeatured.urlPath}
                className="paper-card group mt-8 block overflow-hidden rounded-2xl p-2.5 transition hover:-translate-y-1 hover:border-ochre"
              >
                <div className="aspect-[2/3] overflow-hidden rounded-xl">
                  <img
                    src={secondaryFeatured.frontmatter.featuredImage}
                    alt={
                      secondaryFeatured.frontmatter.featuredImageAlt ||
                      secondaryFeatured.frontmatter.title
                    }
                    width={800}
                    height={1200}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-2.5 px-1 font-mono text-[10px] uppercase tracking-wider text-terracotta-dark">
                  Plate 02 · PY43 Study
                </p>
              </Link>
            )}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="deckle-divider" />
      </div>

      {/* 4 Silos Directory */}
      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ochre-dark">
              Structured Archive
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-ink">
              Four Studio Silos
            </h2>
          </div>
          <p className="max-w-md text-sm text-ink-muted">
            Every guide lives in a dedicated subject silo—from archival cotton
            sheets to conservation framing and vertical 2:3 editions.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {SILO_LIST.map((silo) => {
            const Icon = SILO_ICONS[silo.slug];
            const count = articles.filter((a) => a.silo === silo.slug).length;
            return (
              <Link
                key={silo.slug}
                href={silo.path}
                className="paper-card group flex flex-col justify-between rounded-2xl p-6 transition hover:-translate-y-0.5 hover:border-ochre"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-border-paper bg-subtle"
                      style={{ color: silo.accent }}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {count} guides
                    </span>
                  </div>
                  <h3 className="mt-4 font-serif text-xl font-semibold text-ink group-hover:text-terracotta-dark">
                    {silo.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {silo.description}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-ochre-dark group-hover:text-terracotta-dark">
                  Open silo
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Latest Studio Guides */}
      <section className="mx-auto max-w-6xl px-5 pb-6 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border-paper pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ochre-dark">
              Complete Index
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-ink">
              Featured Studio Guides &amp; Editions
            </h2>
          </div>
          <span className="font-mono text-xs text-ink-muted">
            {articles.length} published notes
          </span>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {articles.map((article) => (
            <ArticleCard key={`${article.silo}-${article.slug}`} article={article} />
          ))}
        </div>
      </section>
    </>
  );
}
