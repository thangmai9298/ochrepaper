import { SITE_NAME } from "@/lib/site";
import { buildMetadata, buildWebPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: "Affiliate Disclosure",
  description:
    "Full FTC affiliate and studio partner disclosure explaining how OchrePaper uses rel=sponsored links for art supply retailers, Etsy downloads, and Zazzle prints.",
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <JsonLd
        data={buildWebPageJsonLd({
          path: "/affiliate-disclosure",
          title: "Affiliate & Partner Disclosure",
          description:
            "Full FTC affiliate and studio partner disclosure explaining how OchrePaper uses rel=sponsored links for external art references, Etsy, and Zazzle.",
        })}
      />
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ochre-dark">
        FTC Transparency Notice
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        Affiliate &amp; Partner Disclosure
      </h1>
      <div className="studio-prose prose prose-stone mt-8">
        <p>
          In accordance with the Federal Trade Commission (FTC) guidelines
          concerning endorsements and testimonials, {SITE_NAME} discloses that
          certain outbound links on this website are affiliate links or links to
          external collections and references on Etsy and Zazzle.
        </p>
        <h2>How Commissions Work</h2>
        <p>
          When you click a retailer link to purchase watercolor paper, pigments,
          archival framing hardware, or studio prints and complete a qualifying
          order, {SITE_NAME} may earn a small referral commission or direct
          creator royalty. The price you pay is never increased by using our
          links.
        </p>
        <h2>Link Markup &amp; Tracking</h2>
        <p>
          Every outbound affiliate and marketplace CTA on {SITE_NAME} carries{" "}
          <code>rel=&quot;sponsored nofollow noopener&quot;</code> and may
          include standard UTM parameters (<code>utm_source=ochrepaper</code>) so
          we can measure which framing guides and pigment swatch articles are
          most useful to readers.
        </p>
        <h2>Editorial Independence</h2>
        <p>
          Pigment Color Index data, cotton rag sizing comparisons, and UV
          glazing recommendations are never altered for commission rates. We
          explicitly call out trade-offs such as vegan vs. gelatin sizing,
          granulation tendencies, and ISO A-series cropping constraints.
        </p>
      </div>
    </div>
  );
}
