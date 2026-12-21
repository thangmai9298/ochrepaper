import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { ArticleSummary } from "@/lib/content";
import { SILOS, formatDisplayDate } from "@/lib/site";
import { PaletteStrip } from "@/components/mdx/PaletteStrip";

interface ArticleCardProps {
  article: ArticleSummary;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const silo = SILOS[article.silo];

  return (
    <article className="paper-card group flex flex-col overflow-hidden rounded-2xl transition duration-200 hover:-translate-y-0.5 hover:border-ochre/65">
      <Link
        href={article.urlPath}
        className="block overflow-hidden border-b border-border-paper bg-subtle p-3"
      >
        <div className="aspect-[2/3] overflow-hidden rounded-xl border border-border-strong/60 bg-card">
          <img
            src={article.frontmatter.featuredImage}
            alt={article.frontmatter.featuredImageAlt || article.frontmatter.title}
            width={800}
            height={1200}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold uppercase tracking-[0.12em]">
            <Link
              href={silo.path}
              className="text-ochre-dark transition hover:text-terracotta-dark"
            >
              {silo.label}
            </Link>
            <span className="inline-flex items-center gap-1 font-mono font-normal text-ink-muted">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {article.readingTimeMinutes} min
            </span>
          </div>

          <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-ink">
            <Link
              href={article.urlPath}
              className="transition group-hover:text-terracotta-dark"
            >
              {article.frontmatter.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
            {article.frontmatter.description}
          </p>
        </div>

        <div className="space-y-3 border-t border-border-paper pt-3.5">
          <div className="flex items-center justify-between gap-2">
            <PaletteStrip colors={article.frontmatter.paletteHex} compact />
            <span className="font-mono text-[11px] text-ink-muted">
              {formatDisplayDate(article.frontmatter.updatedAt)}
            </span>
          </div>
          <Link
            href={article.urlPath}
            className="inline-flex items-center gap-1 text-xs font-semibold text-ink transition hover:text-terracotta-dark"
          >
            Read studio guide
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
