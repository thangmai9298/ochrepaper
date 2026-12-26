import Link from "next/link";
import type { ArticleSummary } from "@/lib/content";
import { SILOS, formatDisplayDate, withBasePath } from "@/lib/site";

interface ArticleCardProps {
  article: ArticleSummary;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const silo = SILOS[article.silo];

  return (
    <article className="group flex flex-col bg-transparent">
      <Link href={article.urlPath} className="block overflow-hidden bg-card-white">
        <img
          src={withBasePath(article.frontmatter.featuredImage)}
          alt={article.frontmatter.featuredImageAlt || article.frontmatter.title}
          width={800}
          height={1200}
          className="aspect-[3/4] w-full object-cover transition duration-300 group-hover:opacity-92"
          loading="lazy"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between gap-2.5 pt-2.5">
        <div>
          <h3 className="text-[15px] font-medium leading-[1.35] tracking-[0.08px] text-ink">
            <Link
              href={article.urlPath}
              className="transition group-hover:text-deep-iris"
            >
              {article.frontmatter.title}
            </Link>
          </h3>
          <p className="mt-1 line-clamp-2 text-[13px] leading-[1.45] text-graphite">
            {article.frontmatter.description}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <Link
            href={silo.path}
            className="rounded-[75px] border-l-2 border-l-hi-vis-yellow px-2 py-0.5 text-[11px] tracking-[0.33px] text-ink transition hover:text-deep-iris"
          >
            {silo.shortLabel}
          </Link>
          <span className="type-label text-graphite">
            {formatDisplayDate(article.frontmatter.updatedAt)}
          </span>
        </div>
      </div>
    </article>
  );
}
