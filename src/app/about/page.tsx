import Link from "next/link";
import { SITE_EMAIL, SITE_NAME } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About the Studio",
  description:
    "How OchrePaper tests 100% cotton watercolor papers, swatches Color Index mineral pigments, and curates archival 2:3 wall-art prints for US, UK, CA, and AU homes.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ochre-dark">
        Editorial Colophon
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
        About {SITE_NAME}
      </h1>
      <div className="studio-prose prose prose-stone mt-8">
        <p>
          <strong>{SITE_NAME}</strong> is an independent fine-art studio journal
          built for watercolor painters, printmakers, and collectors furnishing
          calm, tactile spaces across the United States, United Kingdom, Canada,
          and Australia.
        </p>
        <h2>How We Evaluate Materials</h2>
        <p>
          Every paper and pigment note follows verifiable manufacturer
          standards: ISO 9706 permanence for mould-made cotton rag sheets, ASTM
          lightfastness ratings, and official Color Index pigment codes such as{" "}
          <code>PY43</code> (Yellow Ochre), <code>PBr7</code> (Burnt Sienna), and{" "}
          <code>PR101</code> (synthetic Red Iron Oxide).
        </p>
        <h2>Why Vertical 2:3 Proportions</h2>
        <p>
          Across both North American imperial frames (<code>8×12</code>,{" "}
          <code>12×18</code>, <code>16×24</code>, <code>24×36 in</code>) and
          metric European/Australian poster frames (<code>20×30</code> through{" "}
          <code>60×90 cm</code>), the 2:3 ratio eliminates awkward edge cropping
          and keeps diptych spacing predictable.
        </p>
        <h2>Contact</h2>
        <p>
          Editorial corrections, pigment swatch submissions, or print sizing
          questions can be sent to{" "}
          <a href={`mailto:${SITE_EMAIL}`}>{SITE_EMAIL}</a>. Read our full{" "}
          <Link href="/affiliate-disclosure">affiliate disclosure</Link> for how
          our independent publishing is funded.
        </p>
      </div>
    </div>
  );
}
