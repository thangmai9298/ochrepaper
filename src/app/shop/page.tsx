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
        <section className="mx-auto max-w-[1200px] px-5 pb-14">
          <div className="border-t border-faint-line pt-10">
            <span className="inline-block rounded-[75px] border-l-2 border-l-hi-vis-yellow px-2.5 py-0.5 text-[11px] tracking-[0.33px] text-ink">
              Etsy &amp; Zazzle Edition Specs
            </span>
            <h2 className="type-heading mt-2 text-ink">
              Studio Etsy Edition Details
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-[1.53] text-graphite">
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
                    className="flex flex-col justify-between gap-4 border border-faint-line bg-card-white p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-[75px] border border-faint-line px-2.5 py-0.5 font-mono text-[10px] text-ink">
                          {item.attributes.framingRatio}
                        </span>
                        <span className="font-mono text-[12px] font-medium text-ink">
                          {item.attributes.format.includes("PDF") ? "Printable PDF" : "300 DPI Digital"}
                        </span>
                      </div>
                      <h3 className="mt-3 font-broadsheet text-[19px] leading-snug tracking-[0.04em] text-ink">
                        {item.title.split(",")[0]}
                      </h3>
                      <p className="mt-2 text-[13px] leading-relaxed text-graphite">
                        {item.description.split("\n")[0]}
                      </p>

                      <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-faint-line pt-3 text-[12px]">
                        <div>
                          <dt className="type-label text-graphite">Style</dt>
                          <dd className="font-medium text-ink">{item.attributes.style}</dd>
                        </div>
                        <div>
                          <dt className="type-label text-graphite">Best Rooms</dt>
                          <dd className="font-medium text-ink">{item.attributes.room}</dd>
                        </div>
                        <div>
                          <dt className="type-label text-graphite">Format</dt>
                          <dd className="font-medium text-ink">{item.attributes.format}</dd>
                        </div>
                        <div>
                          <dt className="type-label text-graphite">Ratio</dt>
                          <dd className="font-medium text-ink">{item.attributes.orientation}</dd>
                        </div>
                      </dl>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-faint-line pt-3.5 text-[12px]">
                      <Link
                        href={item.articlePath}
                        className="text-deep-iris hover:underline"
                      >
                        Read companion guide →
                      </Link>
                      <a
                        href={etsyLink}
                        target="_blank"
                        rel={AFFILIATE_REL}
                        className="inline-flex items-center gap-1 rounded-[75px] bg-ink px-4 py-1.5 text-[12px] text-card-white transition hover:bg-deep-iris"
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
