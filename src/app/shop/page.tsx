import { SILOS } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import { SiloHubPage } from "@/components/article/SiloHubPage";

export const metadata = buildMetadata({
  title: SILOS.shop.title,
  description: SILOS.shop.description,
  path: SILOS.shop.path,
});

export default function ShopIndexPage() {
  return <SiloHubPage silo="shop" />;
}
