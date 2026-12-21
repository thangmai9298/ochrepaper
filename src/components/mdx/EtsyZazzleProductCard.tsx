import { ExternalLink, ShoppingBag } from "lucide-react";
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
    <aside className="paper-card not-prose my-8 overflow-hidden rounded-2xl">
      <div className="grid gap-6 p-5 sm:grid-cols-[190px_1fr] sm:p-6">
        {/* Vertical 2:3 preview */}
        <div className="mx-auto w-full max-w-[190px]">
          <div className="aspect-[2/3] overflow-hidden rounded-xl border border-border-strong bg-subtle p-2 shadow-sm">
            {image ? (
              <img
                src={image}
                alt={title}
                width={800}
                height={1200}
                className="h-full w-full rounded-md object-cover"
                loading="lazy"
              />
            ) : (
              <div
                className="flex h-full w-full flex-col justify-between rounded-md p-3"
                style={{
                  background: `linear-gradient(160deg, ${paletteHex[2] || "#E8DCC8"} 0%, ${paletteHex[0] || "#C68B3C"} 56%, ${paletteHex[1] || "#A44A3F"} 100%)`,
                }}
              >
                <span className="self-end rounded-sm bg-[#FBF8F3]/85 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink">
                  2:3
                </span>
                <span className="rounded-sm bg-[#FBF8F3]/90 px-2 py-1 font-serif text-xs font-semibold text-ink">
                  {title}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Details & dual CTAs */}
        <div className="flex flex-col justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-subtle px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-ochre-dark">
                <ShoppingBag className="h-3 w-3" aria-hidden="true" />
                Studio Print Edition
              </span>
              {priceRange && (
                <span className="font-mono text-xs text-ink-muted">
                  {priceRange}
                </span>
              )}
            </div>

            <h4 className="mt-2 font-serif text-2xl font-semibold leading-snug text-ink">
              {title}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {subtitle}
            </p>

            <p className="mt-3 font-mono text-[11px] text-ink-muted">
              <strong className="font-sans font-semibold text-ink">
                Included 2:3 Ratios:
              </strong>{" "}
              {sizes}
            </p>

            <div className="mt-2.5 flex flex-wrap gap-1.5 font-mono text-[10px] font-medium text-ochre-dark">
              <span className="rounded bg-subtle px-2 py-0.5">300 DPI</span>
              <span className="rounded bg-subtle px-2 py-0.5">2:3 US &amp; Metric</span>
              <span className="rounded bg-subtle px-2 py-0.5">Archival Matte</span>
            </div>

            <div className="mt-3.5">
              <PaletteStrip colors={paletteHex} compact />
            </div>
          </div>

          <div className="space-y-3 border-t border-border-paper pt-4">
            <div className="flex flex-wrap gap-2.5">
              <a
                href={trackedEtsyUrl}
                target="_blank"
                rel={AFFILIATE_REL}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-terracotta px-5 py-2.5 text-xs font-semibold text-paper transition hover:bg-terracotta-dark"
              >
                Shop Digital &amp; Studio Print on Etsy
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={trackedZazzleUrl}
                target="_blank"
                rel={AFFILIATE_REL}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-ink bg-card px-5 py-2.5 text-xs font-semibold text-ink transition hover:bg-ink hover:text-paper"
              >
                Order Archival Print on Zazzle
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <p className="text-[11px] text-ink-muted">
              Partner links include UTM attribution and use{" "}
              <code className="font-mono text-[10px]">
                rel=&quot;sponsored nofollow noopener&quot;
              </code>
              . See our{" "}
              <a
                href="/affiliate-disclosure"
                className="underline decoration-ochre/60 underline-offset-2 hover:text-terracotta-dark"
              >
                FTC affiliate disclosure
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}
