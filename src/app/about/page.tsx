import Link from "next/link";
import { SITE_EMAIL, SITE_NAME } from "@/lib/site";
import { buildMetadata, buildWebPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata({
  title: "About the Journal",
  description:
    "OchrePaper is an independent art and painting knowledge blog covering trending color palettes, painting movements, art history, and pigment theory.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <JsonLd
        data={buildWebPageJsonLd({
          path: "/about",
          title: `About ${SITE_NAME}`,
          description:
            "OchrePaper is an independent art and painting knowledge blog covering trending color palettes, painting movements, art history, and pigment theory.",
          type: "AboutPage",
        })}
      />
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ochre-dark">
        Editorial Colophon
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        About {SITE_NAME}
      </h1>
      <div className="studio-prose prose prose-stone mt-8">
        <p>
          <strong>{SITE_NAME}</strong> is an independent painting and visual-art
          knowledge blog. We publish essays on seasonal color trends, art
          movements, historical painting styles, pigment theory, and studio
          craft—we do <strong>not</strong> sell products directly on this site.
        </p>
        <h2>What We Research &amp; Publish</h2>
        <p>
          Our articles translate exhibition trends, museum collections, and
          technical craft standards into readable reference guides: Color Index
          pigment codes such as <code>PY43</code> (Yellow Ochre),{" "}
          <code>PBr7</code> (Burnt Sienna), and <code>PR101</code> (Red Iron
          Oxide), ISO 9706 paper permanence, and contemporary color forecasting.
        </p>
        <h2>Curated External Links</h2>
        <p>
          When readers want to explore artworks, prints, or reference editions
          mentioned in an essay, we point outward to trusted external galleries
          and creative marketplaces with clear attribution.
        </p>
        <h2>Contact</h2>
        <p>
          Editorial notes, exhibition tips, or corrections can be sent to{" "}
          <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>. Read our full{" "}
          <Link href="/affiliate-disclosure">affiliate disclosure</Link> for how
          our independent publishing is supported.
        </p>
      </div>
    </div>
  );
}
