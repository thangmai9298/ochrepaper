import Link from "next/link";
import { getArticlesBySilo } from "@/lib/content";
import { SILOS, type SiloSlug } from "@/lib/site";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArticleCard } from "@/components/article/ArticleCard";

interface SiloHubPageProps {
  silo: SiloSlug;
}

export function SiloHubPage({ silo }: SiloHubPageProps) {
  const def = SILOS[silo];
  const articles = getArticlesBySilo(silo);
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: def.label, path: def.path },
  ];

  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(breadcrumbs)} />
      <div className="mx-auto max-w-[1200px] px-5 py-10">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="type-label flex items-center gap-2 text-graphite">
            <li>
              <Link href="/" className="transition hover:text-deep-iris">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-ink" aria-current="page">
              {def.label}
            </li>
          </ol>
        </nav>

        <header className="max-w-3xl border-b border-faint-line pb-8">
          <span className="inline-block rounded-[75px] border-l-2 border-l-hi-vis-yellow px-2.5 py-0.5 text-[11px] tracking-[0.33px] text-ink">
            {def.eyebrow}
          </span>
          <h1 className="type-display mt-3 text-ink">{def.title}</h1>
          <p className="mt-4 text-[15px] leading-[1.53] tracking-[0.08px] text-graphite">
            {def.description}
          </p>
        </header>

        <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard key={`${article.silo}-${article.slug}`} article={article} />
          ))}
        </div>
      </div>
    </>
  );
}
