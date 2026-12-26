import Link from "next/link";
import { CalendarDays, Clock, ExternalLink, Info } from "lucide-react";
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
import { getMediaCreditForPath } from "@/lib/media";
import { ArticleCard } from "./ArticleCard";

interface ArticleLayoutProps {
  article: ArticleDocument;
  renderedMdx: React.ReactNode;
  related: ArticleSummary[];
}

function extractTocHeadings(markdown: string): { text: string; id: string }[] {
  const headings: { text: string; id: string }[] = [];
  for (const line of markdown.split(/\r?\n/)) {
    const m = line.match(/^##\s+(.+?)\s*$/);
    if (!m) continue;
    const text = m[1].replace(/[`*_~]/g, "").trim();
    const id = text
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-");
    if (text && id) headings.push({ text, id });
  }
  return headings;
}

export function ArticleLayout({
  article,
  renderedMdx,
  related,
}: ArticleLayoutProps) {
  const { frontmatter, silo, slug, urlPath, readingTimeMinutes } = article;
  const siloDef = SILOS[silo];
  const mediaCredit = getMediaCreditForPath(frontmatter.featuredImage);
  const toc = extractTocHeadings(article.content);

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

      <article className="mx-auto max-w-[1200px] px-5 pb-24 pt-10">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="type-label flex flex-wrap items-center gap-2 text-graphite">
            <li>
              <Link href="/" className="hover:text-deep-iris">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href={siloDef.path} className="hover:text-deep-iris">
                {siloDef.label}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink" aria-current="page">
              {frontmatter.title}
            </li>
          </ol>
        </nav>

        {/* Broadsheet 2-Column Article Hero */}
        <header className="grid gap-8 border-b border-faint-line pb-10 lg:grid-cols-[1fr_280px] lg:items-start">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href={siloDef.path}
                className="rounded-[75px] border-l-2 border-l-hi-vis-yellow px-2.5 py-0.5 text-[11px] tracking-[0.33px] text-ink hover:text-deep-iris"
              >
                {siloDef.label}
              </Link>
              <span className="type-label text-graphite">{frontmatter.pillar}</span>
            </div>

            <h1 className="type-display mt-4 text-ink">
              {frontmatter.title}
            </h1>

            <p className="mt-4 max-w-2xl text-[17px] leading-[1.53] tracking-[0.02em] text-graphite">
              {frontmatter.description}
            </p>

            <div className="type-label mt-5 flex flex-wrap items-center gap-5 text-graphite">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
                Updated{" "}
                <time dateTime={frontmatter.updatedAt} className="text-ink">
                  {formatDisplayDate(frontmatter.updatedAt)}
                </time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
                {readingTimeMinutes} min read
              </span>
            </div>

            <div className="mt-6">
              <p className="type-label mb-2 text-graphite">
                Article Pigment Palette
              </p>
              <PaletteStrip colors={frontmatter.paletteHex} />
            </div>

            {frontmatter.affiliateDisclosure && (
              <div className="mt-5 flex items-start gap-2.5 border-l-2 border-hi-vis-yellow bg-banner-cream px-4 py-3 text-[12px] leading-relaxed text-ink">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" aria-hidden="true" />
                <p>
                  <strong className="font-medium">Disclosure:</strong>{" "}
                  {AFFILIATE_DISCLOSURE_SHORT}{" "}
                  <Link
                    href="/affiliate-disclosure"
                    className="text-deep-iris underline underline-offset-2"
                  >
                    Read full policy
                  </Link>
                  .
                </p>
              </div>
            )}
          </div>

          <figure className="mx-auto w-full max-w-[280px]">
            <div className="bg-card-white p-0">
              <img
                src={frontmatter.featuredImage}
                alt={frontmatter.featuredImageAlt || frontmatter.title}
                width={800}
                height={1200}
                className="aspect-[2/3] w-full object-cover"
                fetchPriority="high"
              />
            </div>
            <figcaption className="type-label mt-2 text-center text-slate">
              {mediaCredit ? (
                <>
                  {mediaCredit.title ? `"${mediaCredit.title}" — ` : ""}
                  {mediaCredit.attribution} ({mediaCredit.license})
                </>
              ) : (
                "2:3 Vertical Studio Plate · OchrePaper"
              )}
            </figcaption>
          </figure>
        </header>

        {toc.length >= 2 && (
          <nav
            aria-label="In this essay"
            className="mx-auto mt-8 max-w-[78ch] border-l-2 border-hi-vis-yellow bg-card-white px-5 py-4"
          >
            <p className="type-label uppercase text-graphite">In This Essay</p>
            <ol className="mt-2.5 grid gap-1.5 text-[14px] text-ink sm:grid-cols-2">
              {toc.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} className="hover:text-deep-iris hover:underline underline-offset-2">
                    {h.text}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className="studio-prose prose prose-neutral mx-auto mt-8 max-w-[78ch] bg-card-white p-6 sm:p-10">
          {renderedMdx}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-faint-line pt-5">
          <span className="type-label text-graphite">Tags:</span>
          {frontmatter.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-[75px] border border-faint-line px-3 py-1 text-[11px] tracking-[0.33px] text-graphite"
            >
              {tag}
            </span>
          ))}
        </div>

        <section
          aria-labelledby="faq-heading"
          className="mt-10 border border-faint-line bg-card-white p-6 sm:p-8"
        >
          <p className="type-label uppercase text-graphite">Studio Q&amp;A</p>
          <h2 id="faq-heading" className="type-heading mt-1 text-ink">
            Frequently Asked Questions
          </h2>
          <div className="mt-5 divide-y divide-faint-line">
            {frontmatter.faq.map((item, idx) => (
              <details key={idx} open={idx === 0} className="group py-4 first:pt-0 last:pb-0">
                <summary className="cursor-pointer list-none text-[16px] font-medium text-ink hover:text-deep-iris">
                  <span className="flex items-start justify-between gap-4">
                    <span>{item.question}</span>
                    <span className="font-mono text-sm text-graphite group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </span>
                </summary>
                <p className="mt-2 pr-6 text-[15px] leading-[1.53] text-graphite">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section className="mt-10 bg-banner-cream p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="type-label uppercase text-graphite">
                Further Exploration
              </p>
              <h2 className="type-heading mt-1 text-ink">
                External Art References
              </h2>
              <p className="mt-2 text-[15px] leading-[1.53] text-ink">
                OchrePaper is a painting and color-trend knowledge blog. Explore
                related artworks and archival prints via trusted off-site
                creative marketplaces below.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={etsyFooterUrl}
                target="_blank"
                rel={AFFILIATE_REL}
                className="inline-flex items-center gap-1.5 rounded-[75px] bg-ink px-5 py-2.5 text-[13px] text-card-white transition hover:bg-deep-iris"
              >
                Explore Artworks on Etsy
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={zazzleFooterUrl}
                target="_blank"
                rel={AFFILIATE_REL}
                className="inline-flex items-center gap-1.5 rounded-[75px] border border-ink px-5 py-2.5 text-[13px] text-ink transition hover:border-deep-iris hover:text-deep-iris"
              >
                Browse Prints on Zazzle
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="mt-12">
            <div className="flex items-baseline justify-between border-b border-faint-line pb-3">
              <h2 className="type-heading text-ink">Related Studio Notes</h2>
              <Link href={siloDef.path} className="type-label text-ink hover:text-deep-iris">
                All {siloDef.label} →
              </Link>
            </div>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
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
