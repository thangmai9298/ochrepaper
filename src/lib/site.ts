export const SITE_NAME = "OchrePaper";
export const SITE_TAGLINE = "Traditional & Digital Painting, Illustration, Color Trends & Art Movements";
export const SITE_DESCRIPTION =
  "Independent visual art blog covering traditional and digital painting techniques, illustration workflows, modern and contemporary art movements, color theory, editorial perspectives, and SEO-ready tutorials.";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://ochrepaper.com"
).replace(/\/+$/, "");
export const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || "").replace(/\/+$/, "");

export function withBasePath(src: string): string {
  if (!src || !BASE_PATH || !src.startsWith("/")) return src;
  if (src.startsWith(`${BASE_PATH}/`)) return src;
  return `${BASE_PATH}${src}`;
}

export const SITE_LOCALE = "en_US";
export const SITE_EMAIL = "studio@ochrepaper.com";

export const AFFILIATE_DISCLOSURE_SHORT =
  "OchrePaper is an independent art and painting blog. We do not sell products directly; some outbound links to art galleries, books, or creative marketplaces are partner links that may earn a small referral commission at no cost to you.";

export type SiloSlug = "supplies" | "swatches" | "wall-art-guides" | "shop";

export interface SiloDefinition {
  slug: SiloSlug;
  path: `/${SiloSlug}`;
  label: string;
  shortLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  accent: string;
}

export const SILOS: Record<SiloSlug, SiloDefinition> = {
  supplies: {
    slug: "supplies",
    path: "/supplies",
    label: "Painting & Digital Craft",
    shortLabel: "Craft & Tutorials",
    eyebrow: "Traditional & Digital",
    title: "Painting Techniques, Digital Illustration & Tutorials",
    description:
      "Step-by-step guides comparing watercolor, gouache, oil, and acrylic craft alongside digital painting, Procreate/Clip Studio workflows, and color studies.",
    accent: "#8E5F20",
  },
  swatches: {
    slug: "swatches",
    path: "/swatches",
    label: "Color Trends & Theory",
    shortLabel: "Color Theory",
    eyebrow: "Palettes & Pigments",
    title: "Color Trends, Pigment Chemistry & Digital Palettes",
    description:
      "Seasonal color trends, Color Index earth-pigment studies (PY43, PBr7, PR101), sRGB/CMYK harmony, undertone mixing notes, and hex references.",
    accent: "#A44A3F",
  },
  "wall-art-guides": {
    slug: "wall-art-guides",
    path: "/wall-art-guides",
    label: "Critique & Art Spaces",
    shortLabel: "Critique & Spaces",
    eyebrow: "Perspectives & Curation",
    title: "Editorial Perspectives, Critique & Visual Composition",
    description:
      "Critical essays on exhibitions, visual storytelling, composition, museum lighting, negative space, and archival matting.",
    accent: "#6E5846",
  },
  shop: {
    slug: "shop",
    path: "/shop",
    label: "Art Styles & Movements",
    shortLabel: "Styles & Movements",
    eyebrow: "Modern & Contemporary",
    title: "Modern, Contemporary & Illustration Movements",
    description:
      "In-depth essays exploring Modernism, Contemporary painting, botanical illustration, woodblock prints, and digital illustration aesthetics—with curated external references.",
    accent: "#C68B3C",
  },
};

export const SILO_LIST: SiloDefinition[] = [
  SILOS.supplies,
  SILOS.swatches,
  SILOS["wall-art-guides"],
  SILOS.shop,
];

export const AFFILIATE_REL = "sponsored nofollow noopener";

export function isExternalUrl(href: string): boolean {
  return /^https?:\/\//i.test(href);
}

export function buildUtmUrl(
  baseUrl: string,
  params: {
    campaign: string;
    content: string;
    medium?: string;
    source?: string;
  }
): string {
  try {
    const url = new URL(baseUrl);
    url.searchParams.set("utm_source", params.source ?? "ochrepaper");
    url.searchParams.set("utm_medium", params.medium ?? "editorial");
    url.searchParams.set("utm_campaign", params.campaign);
    url.searchParams.set("utm_content", params.content);
    return url.toString();
  } catch {
    return baseUrl;
  }
}

export function formatDisplayDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}
