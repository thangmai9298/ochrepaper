import { SITE_EMAIL, SITE_NAME } from "@/lib/site";
import { buildMetadata, buildWebPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How OchrePaper handles privacy, static-first delivery, optional outbound UTM parameters, and third-party marketplace redirects on Etsy and Zazzle.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <JsonLd
        data={buildWebPageJsonLd({
          path: "/privacy-policy",
          title: "Privacy Policy",
          description:
            "How OchrePaper handles privacy, static-first delivery, optional outbound UTM parameters, and third-party marketplace redirects on Etsy and Zazzle.",
        })}
      />
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ochre-dark">
        Studio Policies
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        Privacy Policy
      </h1>
      <div className="studio-prose prose prose-stone mt-8">
        <p>
          {SITE_NAME} is published as a static-first editorial website. We do
          not require user accounts, do not sell personal data, and do not
          collect payment information directly on this domain.
        </p>
        <h2>Outbound Marketplace &amp; Affiliate Links</h2>
        <p>
          Clicking links to Etsy, Zazzle, or art supply retailers takes you to
          third-party websites governed by their own privacy policies and cookie
          notices. Our links append non-identifying UTM campaign tags (for
          example, <code>utm_source=ochrepaper</code>) to understand article
          performance.
        </p>
        <h2>Contacting Us</h2>
        <p>
          If you email <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>, we use
          your message solely to reply to your inquiry.
        </p>
      </div>
    </div>
  );
}
