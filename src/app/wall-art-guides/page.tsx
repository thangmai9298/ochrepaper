import { SILOS } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { SiloHubPage } from "@/components/article/SiloHubPage";

export const metadata = buildMetadata({
  title: SILOS["wall-art-guides"].title,
  description: SILOS["wall-art-guides"].description,
  path: SILOS["wall-art-guides"].path,
});

export default function WallArtGuidesIndexPage() {
  return <SiloHubPage silo="wall-art-guides" />;
}
