import { SILOS } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { SiloHubPage } from "@/components/article/SiloHubPage";

export const metadata = buildMetadata({
  title: SILOS.supplies.title,
  description: SILOS.supplies.description,
  path: SILOS.supplies.path,
});

export default function SuppliesIndexPage() {
  return <SiloHubPage silo="supplies" />;
}
