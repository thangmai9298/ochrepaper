import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getArticleBySlug,
  getRelatedArticles,
  getSiloSlugs,
} from "@/lib/content";
import { renderMdxContent } from "@/lib/mdx";
import { buildMetadata } from "@/lib/seo";
import { ArticleLayout } from "@/components/article/ArticleLayout";

export const dynamicParams = false;

export function generateStaticParams() {
  return getSiloSlugs("shop").map((collection) => ({ collection }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ collection: string }>;
}): Promise<Metadata> {
  const { collection } = await params;
  const article = getArticleBySlug("shop", collection);
  if (!article) return {};

  return buildMetadata({
    title: article.frontmatter.title,
    description: article.frontmatter.description,
    path: article.urlPath,
    image: article.frontmatter.featuredImage,
    imageAlt: article.frontmatter.featuredImageAlt || article.frontmatter.title,
    type: "article",
    publishedTime: article.frontmatter.publishedAt,
    modifiedTime: article.frontmatter.updatedAt,
    tags: article.frontmatter.tags,
  });
}

export default async function ShopCollectionPage({
  params,
}: {
  params: Promise<{ collection: string }>;
}) {
  const { collection } = await params;
  const article = getArticleBySlug("shop", collection);
  if (!article) notFound();

  const renderedMdx = await renderMdxContent(article.content);
  const related = getRelatedArticles(article, 3);

  return (
    <ArticleLayout
      article={article}
      renderedMdx={renderedMdx}
      related={related}
    />
  );
}
