import fs from "node:fs";
import path from "node:path";

export interface EtsyListing {
  id: string;
  articlePath: string;
  etsyUrl: string;
  zazzleUrl: string;
  priceUsd: number;
  title: string;
  tags: string[];
  description: string;
  attributes: Record<string, string>;
  images: string[];
}

export function getEtsyListings(): EtsyListing[] {
  const filePath = path.join(process.cwd(), "content", "etsy-listings.json");
  if (!fs.existsSync(filePath)) return [];
  const raw = JSON.parse(fs.readFileSync(filePath, "utf8")) as {
    listings?: EtsyListing[];
  };
  return raw.listings || [];
}
