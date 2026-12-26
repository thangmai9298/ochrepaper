export const SITE_NAME = "OchrePaper";
export const SITE_TAGLINE = "Painting Knowledge, Color Trends & Visual Art Movements";
export const SITE_DESCRIPTION =
  "Independent art and painting journal exploring trending color palettes, painting styles, art history, pigment theory, and contemporary visual movements.";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://ochrepaper.com"
).replace(/\/+$/, "");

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
    label: "Painting Techniques",
    shortLabel: "Techniques",
    eyebrow: "Mediums & Craft",
    title: "Painting Techniques, Papers & Studio Craft",
    description:
      "Editorial deep dives on watercolor and gouache methods, cotton paper behavior, brushwork, layering, and timeless studio craft.",
    accent: "#8E5F20",
  },
  swatches: {
    slug: "swatches",
    path: "/swatches",
    label: "Color Trends",
    shortLabel: "Color Trends",
    eyebrow: "Palettes & Color Theory",
    title: "Trending Color Palettes & Pigment Theory",
    description:
      "Seasonal color trends, Color Index earth-pigment studies (PY43, PBr7, PR101), undertone harmonies, mixing notes, and hex references.",
    accent: "#A44A3F",
  },
  "wall-art-guides": {
    slug: "wall-art-guides",
    path: "/wall-art-guides",
    label: "Art & Spaces",
    shortLabel: "Art & Spaces",
    eyebrow: "Curation & Framing",
    title: "Curating Artworks & Visual Composition",
    description:
      "How museums and collectors pair paintings with light, proportions, negative space, archival matting, and interior palettes.",
    accent: "#6E5846",
  },
  shop: {
    slug: "shop",
    path: "/shop",
    label: "Art Movements",
    shortLabel: "Movements",
    eyebrow: "Styles & Curated Picks",
    title: "Art Movements, Aesthetics & External References",
    description:
      "Essays exploring botanical illustration, minimalism, earth-tone abstraction, and historical painting movements—with curated links for further study.",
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
