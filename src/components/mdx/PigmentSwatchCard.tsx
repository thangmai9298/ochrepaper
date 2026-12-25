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
  ctaLabel = "Check Current Price",
}: PigmentSwatchCardProps) {
  const diluted = undertoneHex || `${hex}55`;

  return (
    <aside className="not-prose my-7 border border-faint-line bg-card-white">
      <div className="grid gap-0 sm:grid-cols-[180px_1fr]">
        <div
          className="relative flex min-h-[168px] flex-col justify-between p-4"
          style={{
            background: `linear-gradient(160deg, ${hex} 0%, ${hex} 50%, ${diluted} 100%)`,
          }}
        >
          <span className="self-start rounded-[75px] bg-card-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
            {pigmentCode}
          </span>
          <div className="bg-card-white px-2.5 py-1.5">
            <p className="font-mono text-[11px] font-medium uppercase text-ink">
              {hex}
            </p>
            {undertoneHex && (
              <p className="font-mono text-[10px] uppercase text-graphite">
                Wash: {undertoneHex}
              </p>
            )}
          </div>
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
              <span className="type-label text-graphite">Affiliate link</span>
              <a
                href={affiliateUrl}
                target="_blank"
                rel={AFFILIATE_REL}
                className="inline-flex items-center gap-1.5 rounded-[75px] bg-ink px-4 py-1.5 text-[12px] text-card-white transition hover:bg-deep-iris"
              >
                {ctaLabel}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
