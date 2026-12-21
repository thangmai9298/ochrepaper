import { ExternalLink, Sparkles } from "lucide-react";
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
    <aside className="paper-card not-prose my-7 overflow-hidden rounded-2xl">
      <div className="grid gap-0 sm:grid-cols-[190px_1fr]">
        {/* Tactile wash swatch block */}
        <div
          className="relative flex min-h-[176px] flex-col justify-between p-4"
          style={{
            background: `linear-gradient(160deg, ${hex} 0%, ${hex} 50%, ${diluted} 100%)`,
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full bg-[#FBF8F3]/92 px-2.5 py-0.5 font-mono text-xs font-semibold text-ink shadow-xs">
              {pigmentCode}
            </span>
          </div>
          <div className="rounded-lg bg-[#FBF8F3]/92 px-2.5 py-1.5 backdrop-blur-xs">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wide text-ink">
              {hex}
            </p>
            {undertoneHex && (
              <p className="font-mono text-[10px] uppercase text-ink-muted">
                Wash: {undertoneHex}
              </p>
            )}
          </div>
        </div>

        {/* Pigment metadata & studio notes */}
        <div className="flex flex-col justify-between gap-4 p-5 sm:p-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wider text-ochre-dark">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{brand}</span>
              {binder && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-ink-muted">{binder}</span>
                </>
              )}
            </div>
            <h4 className="mt-1.5 font-serif text-xl font-semibold text-ink">
              {name}
            </h4>

            <dl className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              <div className="rounded-lg border border-border-paper bg-paper/75 px-3 py-2">
                <dt className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                  Lightfastness
                </dt>
                <dd className="mt-0.5 text-xs font-semibold text-ink">
                  {lightfastness}
                </dd>
              </div>
              <div className="rounded-lg border border-border-paper bg-paper/75 px-3 py-2">
                <dt className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                  Transparency
                </dt>
                <dd className="mt-0.5 text-xs font-semibold text-ink">
                  {transparency}
                </dd>
              </div>
              <div className="rounded-lg border border-border-paper bg-paper/75 px-3 py-2">
                <dt className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                  Granulation
                </dt>
                <dd className="mt-0.5 text-xs font-semibold text-ink">
                  {granulation}
                </dd>
              </div>
              <div className="rounded-lg border border-border-paper bg-paper/75 px-3 py-2">
                <dt className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">
                  Staining
                </dt>
                <dd className="mt-0.5 text-xs font-semibold text-ink">
                  {staining}
                </dd>
              </div>
            </dl>

            {notes && (
              <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                {notes}
              </p>
            )}
          </div>

          {affiliateUrl && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-paper pt-3.5">
              <span className="text-[11px] text-ink-muted">
                Affiliate link · Independent studio swatch
              </span>
              <a
                href={affiliateUrl}
                target="_blank"
                rel={AFFILIATE_REL}
                className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 text-xs font-semibold text-paper transition hover:bg-terracotta-dark"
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
