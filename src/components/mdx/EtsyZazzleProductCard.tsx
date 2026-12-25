import { ExternalLink } from "lucide-react";
import { AFFILIATE_REL, buildUtmUrl } from "@/lib/site";
import { PaletteStrip } from "./PaletteStrip";

interface EtsyZazzleProductCardProps {
  title: string;
  subtitle?: string;
  image?: string;
  etsyUrl: string;
  zazzleUrl: string;
  paletteHex?: string[];
  sizes?: string;
  campaign?: string;
  priceRange?: string;
  utmTerm?: string;
}

export function EtsyZazzleProductCard({
  title,
  subtitle = "Archival 2:3 vertical artwork ready for standard US & metric frames.",
  image,
  etsyUrl,
  zazzleUrl,
  paletteHex = ["#C68B3C", "#A44A3F", "#E8DCC8", "#2C221E"],
  sizes = '8×12" · 12×18" · 16×24" · 24×36" (20×30 – 60×90 cm)',
  campaign = "print-collection",
  priceRange,
  utmTerm,
}: EtsyZazzleProductCardProps) {
  const safeSlug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const rawEtsyUrl = buildUtmUrl(etsyUrl, {
    campaign,
    content: `${safeSlug}-etsy`,
    medium: "editorial-card",
  });
  const trackedEtsyUrl = utmTerm
    ? `${rawEtsyUrl}${rawEtsyUrl.includes("?") ? "&" : "?"}utm_term=${encodeURIComponent(utmTerm)}`
    : rawEtsyUrl;

  const rawZazzleUrl = buildUtmUrl(zazzleUrl, {
    campaign,
    content: `${safeSlug}-zazzle`,
    medium: "editorial-card",
  });
  const trackedZazzleUrl = utmTerm
    ? `${rawZazzleUrl}${rawZazzleUrl.includes("?") ? "&" : "?"}utm_term=${encodeURIComponent(utmTerm)}`
    : rawZazzleUrl;

  return (
    <aside className="not-prose my-8 border border-faint-line bg-card-white p-5">
      <div className="grid gap-6 sm:grid-cols-[180px_1fr]">
        <div className="mx-auto w-full max-w-[180px] bg-page-mist">
          {image ? (
            <img
              src={image}
              alt={title}
              width={800}
              height={1200}
              className="aspect-[2/3] w-full object-cover"
              loading="lazy"
            />
          ) : (
            <div
              className="flex aspect-[2/3] w-full flex-col justify-between p-3"
              style={{
                background: `linear-gradient(160deg, ${paletteHex[2] || "#E8DCC8"} 0%, ${paletteHex[0] || "#C68B3C"} 56%, ${paletteHex[1] || "#A44A3F"} 100%)`,
              }}
            >
              <span className="self-end bg-card-white px-2 py-0.5 font-mono text-[10px] text-ink">
                2:3
              </span>
              <span className="bg-card-white px-2 py-1 text-xs font-medium text-ink">
                {title}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-[75px] border-l-2 border-l-hi-vis-yellow px-2.5 py-0.5 text-[11px] tracking-[0.33px] text-ink">
                Studio Print Edition
              </span>
              {priceRange && (
                <span className="font-mono text-[11px] text-graphite">
                  {priceRange}
                </span>
              )}
            </div>

            <h4 className="mt-2 font-broadsheet text-[22px] leading-snug tracking-[0.04em] text-ink">
              {title}
            </h4>
            <p className="mt-2 text-[15px] leading-[1.53] text-graphite">
              {subtitle}
            </p>
            <p className="mt-3 font-mono text-[11px] text-graphite">
              Sizes: {sizes}
            </p>

            <div className="mt-2.5 flex flex-wrap gap-2 text-[11px] tracking-[0.33px]">
              <span className="rounded-[75px] border border-faint-line px-2.5 py-0.5 text-ink">
                300 DPI
              </span>
              <span className="rounded-[75px] border border-faint-line px-2.5 py-0.5 text-ink">
                2:3 US &amp; Metric
              </span>
              <span className="rounded-[75px] border border-faint-line px-2.5 py-0.5 text-ink">
                Archival Matte
              </span>
            </div>

            <div className="mt-3.5">
              <PaletteStrip colors={paletteHex} compact />
            </div>
          </div>

          <div className="space-y-2.5 border-t border-faint-line pt-4">
            <div className="flex flex-wrap gap-2.5">
              <a
                href={trackedEtsyUrl}
                target="_blank"
                rel={AFFILIATE_REL}
                className="inline-flex items-center gap-1.5 rounded-[75px] bg-ink px-5 py-2 text-[13px] text-card-white transition hover:bg-deep-iris"
              >
                Shop Digital on Etsy
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={trackedZazzleUrl}
                target="_blank"
                rel={AFFILIATE_REL}
                className="inline-flex items-center gap-1.5 rounded-[75px] border border-ink px-5 py-2 text-[13px] text-ink transition hover:border-deep-iris hover:text-deep-iris"
              >
                Archival Print on Zazzle
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="type-label text-graphite">
              Partner links use <code className="font-mono">rel=&quot;sponsored nofollow noopener&quot;</code>.{" "}
              <a href="/affiliate-disclosure" className="text-deep-iris underline">
                Disclosure
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
