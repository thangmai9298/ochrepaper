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
  return getSiloSlugs("wall-art-guides").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug("wall-art-guides", slug);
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

export default async function WallArtGuideArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug("wall-art-guides", slug);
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
