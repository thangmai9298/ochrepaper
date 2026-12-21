import type { FaqItem, ProductSchemaMeta } from "./content";

export {
  SITE_DESCRIPTION,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
} from "./site";

export interface ArticleFrontmatterLike {
  urlPath: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  pillar: string;
  featuredImage: string;
  tags: string[];
  faq: FaqItem[];
  productMeta?: ProductSchemaMeta;
}
