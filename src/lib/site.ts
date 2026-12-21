export const SITE_NAME = "OchrePaper";
export const SITE_TAGLINE = "Earth Pigments, Fine-Art Papers & 2:3 Studio Prints";
export const SITE_DESCRIPTION =
  "Independent studio journal covering 100% cotton watercolor papers, Color Index pigment swatches, archival 2:3 framing guides, and warm earth-tone print collections.";
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://ochrepaper.com"
).replace(/\/+$/, "");

export const SITE_LOCALE = "en_US";
export const SITE_EMAIL = "studio@ochrepaper.com";

export const AFFILIATE_DISCLOSURE_SHORT =
  "OchrePaper is reader-supported. Some links to art retailers, Etsy, and Zazzle are affiliate or studio partner links—if you purchase through them, we may earn a small commission at no extra cost to you.";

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
    label: "Studio Supplies",
    shortLabel: "Supplies",
    eyebrow: "Archival Materials",
    title: "Fine-Art Paper & Studio Supply Comparisons",
    description:
      "Hands-on testing notes on 100% cotton mould-made papers, archival gouache formulations, sizing behavior, and studio longevity.",
    accent: "#8E5F20",
  },
  swatches: {
    slug: "swatches",
    path: "/swatches",
    label: "Pigment Swatches",
    shortLabel: "Swatches",
    eyebrow: "Color Index Archive",
    title: "Mineral & Earth Pigment Swatches",
    description:
      "Verified Color Index swatches across PY43, PBr7, and PR101 earth oxides with brand comparisons, granulation behavior, mixing charts, and hex references.",
    accent: "#A44A3F",
  },
  "wall-art-guides": {
    slug: "wall-art-guides",
    path: "/wall-art-guides",
    label: "Wall-Art Guides",
    shortLabel: "Framing",
    eyebrow: "Conservation & Scale",
    title: "2:3 Print Sizing & Archival Framing Guides",
    description:
      "Practical framing guides for US, UK, CA, and AU rooms covering exact 2:3 imperial-to-metric dimensions, mat borders, UV glazing, and hanging heights.",
    accent: "#6E5846",
  },
  shop: {
    slug: "shop",
    path: "/shop",
    label: "2:3 Print Shop",
    shortLabel: "Shop",
    eyebrow: "Curated Collections",
    title: "Vertical 2:3 Studio Print Collections",
    description:
      "Earth-toned botanical and mineral wash prints composed in vertical 2:3 proportions for effortless archival framing via Etsy and Zazzle.",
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
