import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { AFFILIATE_REL, SILOS, buildUtmUrl } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { getEtsyListings } from "@/lib/etsy";
import { SiloHubPage } from "@/components/article/SiloHubPage";

export const metadata = buildMetadata({
  title: SILOS.shop.title,
  description: SILOS.shop.description,
  path: SILOS.shop.path,
});

export default function ShopIndexPage() {
  const listings = getEtsyListings();

  return (
    <>
      <SiloHubPage silo="shop" />

      {listings.length > 0 && (
        <section className="mx-auto max-w-6xl px-5 pb-14 sm:px-8">
          <div className="border-t border-border-paper pt-10">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ochre-dark">
              Etsy &amp; Zazzle Edition Specs
            </p>
            <h2 className="mt-1 font-serif text-3xl font-semibold text-ink">
              Studio Etsy Edition Details
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
              Every edition below ships as 300 DPI exact 2:3 files via Etsy (with
              optional archival physical printing and framing via Zazzle).
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {listings.map((item) => {
                const etsyLink = buildUtmUrl(item.etsyUrl, {
                  campaign: "shop-hub-specs",
                  content: item.id,
                  medium: "listing-card",
                });
                return (
                  <article
                    key={item.id}
                    className="paper-card flex flex-col justify-between gap-4 rounded-2xl p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="rounded-full bg-subtle px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ochre-dark">
                          {item.attributes.framingRatio}
                        </span>
                        <span className="font-mono font-semibold text-ink">
                          From ${item.priceUsd.toFixed(0)} USD
                        </span>
                      </div>
                      <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-ink">
                        {item.title.split(",")[0]}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                        {item.description.split("\n")[0]}
                      </p>

                      <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-border-paper pt-3 text-xs">
                        <div>
                          <dt className="font-mono text-[10px] uppercase text-ink-muted">
                            Style
                          </dt>
                          <dd className="font-medium text-ink">
                            {item.attributes.style}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[10px] uppercase text-ink-muted">
                            Best Rooms
                          </dt>
                          <dd className="font-medium text-ink">
                            {item.attributes.room}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[10px] uppercase text-ink-muted">
                            Format
                          </dt>
                          <dd className="font-medium text-ink">
                            {item.attributes.format}
                          </dd>
                        </div>
                        <div>
                          <dt className="font-mono text-[10px] uppercase text-ink-muted">
                            Ratio
                          </dt>
                          <dd className="font-medium text-ink">
                            {item.attributes.orientation}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-paper pt-3.5 text-xs">
                      <Link
                        href={item.articlePath}
                        className="font-semibold text-ochre-dark hover:text-terracotta-dark hover:underline"
                      >
                        Read companion guide →
                      </Link>
                      <a
                        href={etsyLink}
                        target="_blank"
                        rel={AFFILIATE_REL}
                        className="inline-flex items-center gap-1 rounded-full bg-terracotta px-4 py-1.5 font-semibold text-paper transition hover:bg-terracotta-dark"
                      >
                        View on Etsy
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
