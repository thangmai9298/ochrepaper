import { ExternalLink } from "lucide-react";
import { AFFILIATE_REL } from "@/lib/site";

interface PigmentSwatchCardProps {
  name: string;
  brand: string;
  pigmentCode: string;
  hex: string;
  undertoneHex?: string;
  lightfastness?: string;
  transparency?: string;
  granulation?: string;
  staining?: string;
  binder?: string;
  notes?: string;
  affiliateUrl?: string;
  ctaLabel?: string;
}

export function PigmentSwatchCard({
  name,
  brand,
  pigmentCode,
  hex,
  undertoneHex,
  lightfastness = "ASTM I",
  transparency = "Semi-Transparent",
  granulation = "Low",
  staining = "1 · Non-Staining",
  binder,
  notes,
  affiliateUrl,
  ctaLabel = "View Official Reference",
}: PigmentSwatchCardProps) {
  return (
    <aside className="not-prose my-7 border border-faint-line bg-card-white">
      <div className="grid gap-0 sm:grid-cols-[180px_1fr]">
        <div className="flex min-h-[188px] flex-col border-b border-faint-line sm:border-b-0 sm:border-r">
          <div
            className="flex flex-1 flex-col justify-between p-3.5"
            style={{ backgroundColor: hex }}
          >
            <span className="self-start rounded-[75px] bg-card-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
              {pigmentCode}
            </span>
            <span className="self-start bg-card-white px-2 py-1 font-mono text-[10px] font-medium uppercase text-ink">
              MASSTONE · {hex}
            </span>
          </div>
          {undertoneHex && (
            <div
              className="flex min-h-[72px] flex-col justify-end border-t border-card-white p-3.5"
              style={{ backgroundColor: undertoneHex }}
            >
              <span className="self-start bg-card-white px-2 py-1 font-mono text-[10px] font-medium uppercase text-ink">
                WASH · {undertoneHex}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between gap-4 p-5">
          <div>
            <p className="type-label uppercase text-graphite">
              {brand}
              {binder ? ` · ${binder}` : ""}
            </p>
            <h4 className="mt-1 font-broadsheet text-[18px] tracking-[0.04em] text-ink">
              {name}
            </h4>

            <dl className="mt-4 grid grid-cols-2 gap-2.5 border-y border-faint-line py-3 sm:grid-cols-4">
              <div>
                <dt className="type-label text-graphite">Lightfastness</dt>
                <dd className="text-[13px] font-medium text-ink">{lightfastness}</dd>
              </div>
              <div>
                <dt className="type-label text-graphite">Transparency</dt>
                <dd className="text-[13px] font-medium text-ink">{transparency}</dd>
              </div>
              <div>
                <dt className="type-label text-graphite">Granulation</dt>
                <dd className="text-[13px] font-medium text-ink">{granulation}</dd>
              </div>
              <div>
                <dt className="type-label text-graphite">Staining</dt>
                <dd className="text-[13px] font-medium text-ink">{staining}</dd>
              </div>
            </dl>

            {notes && (
              <p className="mt-3 text-[14px] leading-[1.53] text-graphite">
                {notes}
              </p>
            )}
          </div>

          {affiliateUrl && (
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <span className="type-label text-graphite">
                {affiliateUrl.includes("dickblick.com") || affiliateUrl.includes("etsy.com") || affiliateUrl.includes("zazzle.com")
                  ? "Brand & partner link"
                  : "Official brand reference"}
              </span>
              <a
                href={affiliateUrl}
                target="_blank"
                rel={AFFILIATE_REL}
                className="inline-flex items-center gap-1.5 rounded-[75px] bg-ink px-4 py-2 text-[12px] font-medium !text-card-white !no-underline transition hover:bg-deep-iris hover:!text-card-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-iris"
              >
                {ctaLabel}
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
