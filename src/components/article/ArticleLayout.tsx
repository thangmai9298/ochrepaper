import Link from "next/link";
import { CalendarDays, ChevronRight, Clock, ExternalLink, Info } from "lucide-react";
import type { ArticleDocument, ArticleSummary } from "@/lib/content";
import {
  AFFILIATE_DISCLOSURE_SHORT,
  AFFILIATE_REL,
  SILOS,
  buildUtmUrl,
  formatDisplayDate,
} from "@/lib/site";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildProductReviewJsonLd,
} from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PaletteStrip } from "@/components/mdx/PaletteStrip";
import { ArticleCard } from "./ArticleCard";

interface ArticleLayoutProps {
  article: ArticleDocument;
  renderedMdx: React.ReactNode;
  related: ArticleSummary[];
}

export function ArticleLayout({
  article,
  renderedMdx,
  related,
}: ArticleLayoutProps) {
  const { frontmatter, silo, slug, urlPath, readingTimeMinutes } = article;
  const siloDef = SILOS[silo];

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: siloDef.label, path: siloDef.path },
    { name: frontmatter.title, path: urlPath },
  ];

  const schemaInput = {
    urlPath,
    title: frontmatter.title,
    description: frontmatter.description,
    publishedAt: frontmatter.publishedAt,
    updatedAt: frontmatter.updatedAt,
    pillar: frontmatter.pillar,
    featuredImage: frontmatter.featuredImage,
    tags: frontmatter.tags,
    faq: frontmatter.faq,
    productMeta: frontmatter.productMeta,
  };

  const etsyFooterUrl = buildUtmUrl(frontmatter.etsyUrl, {
    campaign: silo,
    content: `${slug}-footer-etsy`,
    medium: "article-footer",
  });
  const zazzleFooterUrl = buildUtmUrl(frontmatter.zazzleUrl, {
    campaign: silo,
    content: `${slug}-footer-zazzle`,
    medium: "article-footer",
  });

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <JsonLd data={buildArticleJsonLd(schemaInput)} />
      <JsonLd data={buildFaqJsonLd(frontmatter.faq)} />
      <JsonLd data={buildProductReviewJsonLd(schemaInput)} />

      <article className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-ink-muted">
            <li>
              <Link href="/" className="transition hover:text-ink">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              <Link href={siloDef.path} className="transition hover:text-ink">
                {siloDef.label}
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li className="font-medium text-ink" aria-current="page">
              {frontmatter.title}
            </li>
          </ol>
        </nav>

        {/* Article Hero */}
        <header className="grid gap-8 border-b border-border-paper pb-10 lg:grid-cols-[1fr_290px] lg:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em]">
              <Link
                href={siloDef.path}
                className="rounded-full bg-subtle px-3 py-1 text-ochre-dark transition hover:bg-ochre/20"
              >
                {siloDef.label}
              </Link>
              <span className="text-ink-muted">{frontmatter.pillar}</span>
            </div>

            <h1 className="mt-4 font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-ink sm:text-5xl">
              {frontmatter.title}
            </h1>

            <p className="mt-4 text-lg leading-relaxed text-ink-muted">
              {frontmatter.description}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-ochre-dark" aria-hidden="true" />
                Updated{" "}
                <time dateTime={frontmatter.updatedAt} className="font-medium text-ink">
                  {formatDisplayDate(frontmatter.updatedAt)}
                </time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-ochre-dark" aria-hidden="true" />
                {readingTimeMinutes} min read
              </span>
              <span className="font-mono text-[11px]">
                Published {formatDisplayDate(frontmatter.publishedAt)}
              </span>
            </div>

            <div className="mt-6">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
                Article Pigment Palette
              </p>
              <PaletteStrip colors={frontmatter.paletteHex} />
            </div>

            {frontmatter.affiliateDisclosure && (
              <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-border-strong/70 bg-card px-4 py-3 text-xs leading-relaxed text-ink-muted">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-ochre-dark" aria-hidden="true" />
                <p>
                  <strong className="text-ink">Disclosure:</strong>{" "}
                  {AFFILIATE_DISCLOSURE_SHORT}{" "}
                  <Link
                    href="/affiliate-disclosure"
                    className="font-medium text-ochre-dark underline decoration-ochre/60 underline-offset-2 hover:text-terracotta-dark"
                  >
                    Read full policy
                  </Link>
                  .
                </p>
              </div>
            )}
          </div>

          {/* Vertical 2:3 Studio Artwork */}
          <figure className="mx-auto w-full max-w-[290px]">
            <div className="paper-card aspect-[2/3] overflow-hidden rounded-2xl p-2.5">
              <img
                src={frontmatter.featuredImage}
                alt={frontmatter.featuredImageAlt || frontmatter.title}
                width={800}
                height={1200}
                className="h-full w-full rounded-xl object-cover"
                fetchPriority="high"
              />
            </div>
            <figcaption className="mt-2.5 text-center font-mono text-[10px] uppercase tracking-wider text-ink-muted">
              2:3 Vertical Studio Plate · OchrePaper
            </figcaption>
          </figure>
        </header>

        {/* MDX Body */}
        <div className="studio-prose prose prose-stone mx-auto mt-10 max-w-3xl lg:mx-0 lg:max-w-none">
          {renderedMdx}
        </div>

        {/* Tags */}
        <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-border-paper pt-6">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted">
            Filed under:
          </span>
          {frontmatter.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border-paper bg-card px-3 py-1 text-xs font-medium text-ink-muted"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Structured FAQ matching FAQPage JSON-LD */}
        <section
          aria-labelledby="faq-heading"
          className="paper-card mt-12 rounded-2xl p-6 sm:p-8"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ochre-dark">
            Studio Q&amp;A
          </p>
          <h2
            id="faq-heading"
            className="mt-1 font-serif text-2xl font-semibold text-ink sm:text-3xl"
          >
            Frequently Asked Questions
          </h2>
          <div className="mt-6 divide-y divide-border-paper">
            {frontmatter.faq.map((item, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group py-4 first:pt-0 last:pb-0"
              >
                <summary className="cursor-pointer list-none font-serif text-lg font-semibold text-ink transition hover:text-terracotta-dark">
                  <span className="flex items-start justify-between gap-4">
                    <span>{item.question}</span>
                    <span
                      className="mt-1 font-mono text-sm text-ochre-dark transition group-open:rotate-45"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-2.5 pr-6 text-sm leading-relaxed text-ink-muted">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* Bottom Etsy / Zazzle Studio CTA */}
        <section className="mt-10 rounded-2xl border border-ochre/40 bg-[#EDE3D4] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta-dark">
                Bring This Palette Home
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-ink">
                Explore Matching 2:3 Studio Prints
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Available as high-resolution 2:3 digital downloads on Etsy or
                museum-quality archival physical prints and framed editions on
                Zazzle for US, UK, Canadian, and Australian frame standards.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={etsyFooterUrl}
                target="_blank"
                rel={AFFILIATE_REL}
                className="inline-flex items-center gap-1.5 rounded-full bg-terracotta px-5 py-2.5 text-xs font-semibold text-paper transition hover:bg-terracotta-dark"
              >
                Shop on Etsy
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={zazzleFooterUrl}
                target="_blank"
                rel={AFFILIATE_REL}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink bg-card px-5 py-2.5 text-xs font-semibold text-ink transition hover:bg-ink hover:text-paper"
              >
                Shop on Zazzle
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* Related Articles (strictly internal within OchrePaper) */}
        {related.length > 0 && (
          <section className="mt-14">
            <div className="flex items-end justify-between gap-4 border-b border-border-paper pb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-ochre-dark">
                  Continue Reading
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-ink">
                  Related Studio Notes
                </h2>
              </div>
              <Link
                href={siloDef.path}
                className="text-xs font-semibold text-ochre-dark hover:text-terracotta-dark hover:underline"
              >
                All {siloDef.label} →
              </Link>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={`${item.silo}-${item.slug}`} article={item} />
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
