import { SILOS } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { SiloHubPage } from "@/components/article/SiloHubPage";

export const metadata = buildMetadata({
  title: SILOS.swatches.title,
  description: SILOS.swatches.description,
  path: SILOS.swatches.path,
});

export default function SwatchesIndexPage() {
  return <SiloHubPage silo="swatches" />;
}
