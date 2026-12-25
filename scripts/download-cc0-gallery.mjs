import fs from "node:fs";
import path from "node:path";

/**
 * Downloads 9 distinct high-resolution CC0 1.0 Public Domain museum artworks
 * from Art Institute of Chicago (IIIF) and Cleveland Museum of Art Open Access APIs.
 * Writes complete attribution/provenance to content/media-provenance.json.
 */
const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const PROVENANCE_PATH = path.join(ROOT, "content", "media-provenance.json");
fs.mkdirSync(OUT_DIR, { recursive: true });

const USER_AGENT = "OchrePaperStudio/1.0 (https://ochrepaper.com; studio@ochrepaper.com)";

const TARGETS = [
  { slug: "arches-vs-fabriano-artistico-watercolor-paper", queries: ["watercolor botanical plant", "watercolor landscape study"] },
  { slug: "best-archival-gouache-brands-studio-comparison", queries: ["gouache still life", "still life flowers painting"] },
  { slug: "yellow-ochre-py43-vs-raw-sienna-pigment-guide", queries: ["yellow ochre landscape watercolor", "golden autumn landscape painting"] },
  { slug: "burnt-sienna-pbr7-vs-red-iron-oxide-pr101", queries: ["sanguine chalk drawing", "red chalk figure study"] },
  { slug: "2x3-vertical-print-framing-size-chart", queries: ["living room interior painting", "framed print interior"] },
  { slug: "museum-glass-archival-mat-board-framing-guide", queries: ["redoute lily botanical", "botanical plate engraving"] },
  { slug: "warm-ochre-terracotta-botanical-2x3-prints", queries: ["botanical flowering plant plate", "botanical watercolor flower"] },
  { slug: "minimalist-earth-tone-studio-prints-2x3", queries: ["hiroshige woodblock landscape", "woodblock print mountain"] },
  { slug: "why-museum-prints-need-deckled-edges", queries: ["etching botanical print", "copperplate botanical engraving"] },
];

const usedUrls = new Set();

async function searchAic(query) {
  const url = `https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(query)}&query[term][is_public_domain]=true&fields=id,title,artist_display,date_display,image_id&limit=15`;
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) return [];
  const json = await res.json();
  const iiif = json.config?.iiif_url || "https://www.artic.edu/iiif/2";
  return (json.data || [])
    .filter((item) => item.image_id)
    .map((item) => ({
      source: "Art Institute of Chicago",
      title: String(item.title || "Untitled").slice(0, 100),
      artist: String(item.artist_display || "Unknown Artist").split("\n")[0].slice(0, 90),
      date: String(item.date_display || ""),
      license: "CC0 1.0 Public Domain",
      sourceUrl: `https://www.artic.edu/artworks/${item.id}`,
      imageUrl: `${iiif}/${item.image_id}/full/843,/0/default.jpg`,
    }));
}

async function searchCleveland(query) {
  const url = `https://openaccess-api.clevelandart.org/api/artworks/?q=${encodeURIComponent(query)}&cc0=1&has_image=1&limit=15`;
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) return [];
  const json = await res.json();
  return (json.data || [])
    .filter((item) => item.images?.web?.url)
    .map((item) => ({
      source: "Cleveland Museum of Art",
      title: String(item.title || "Untitled").slice(0, 100),
      artist: String(item.creators?.[0]?.description || "Unknown Artist").slice(0, 90),
      date: String(item.creation_date || ""),
      license: "CC0 1.0 Public Domain",
      sourceUrl: item.url || `https://www.clevelandart.org/art/${item.id}`,
      imageUrl: item.images.web.url,
    }));
}

async function downloadValidImage(url, destPath) {
  const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
  if (!res.ok) return 0;
  const contentType = (res.headers.get("content-type") || "").toLowerCase();
  if (!contentType.includes("image/")) return 0;
  const buf = Buffer.from(await res.arrayBuffer());
  if (buf.length < 20000) return 0;
  fs.writeFileSync(destPath, buf);
  return buf.length;
}

const assets = [];

for (const target of TARGETS) {
  const destPath = path.join(OUT_DIR, `${target.slug}.jpg`);
  let chosen = null;

  for (const q of target.queries) {
    if (chosen) break;
    let candidates = [];
    try {
      const [aic, cma] = await Promise.all([searchAic(q), searchCleveland(q)]);
      // Prefer Cleveland first (reliable direct web JPEG), then AIC IIIF
      candidates = [...cma, ...aic];
    } catch {
      candidates = [];
    }

    for (const cand of candidates) {
      if (usedUrls.has(cand.sourceUrl) || usedUrls.has(cand.imageUrl)) continue;
      try {
        const bytes = await downloadValidImage(cand.imageUrl, destPath);
        if (bytes > 0) {
          usedUrls.add(cand.sourceUrl);
          usedUrls.add(cand.imageUrl);
          chosen = { ...cand, bytes };
          break;
        }
      } catch {
        continue;
      }
    }
  }

  if (!chosen) {
    console.error(`FAILED to download CC0 artwork for ${target.slug}`);
    process.exit(1);
  }

  console.log(`[OK] ${target.slug}.jpg (${Math.round(chosen.bytes / 1024)} KB) — ${chosen.source}: ${chosen.title}`);
  assets.push({
    file: `public/images/articles/${target.slug}.jpg`,
    source: chosen.source,
    title: chosen.title,
    attribution: `${chosen.artist}${chosen.date ? ` (${chosen.date})` : ""} · ${chosen.source}`,
    license: chosen.license,
    sourceUrl: chosen.sourceUrl,
    status: "active",
  });
}

const ledger = {
  site: "OchrePaper",
  updatedAt: "2026-12-25",
  policy: "All production article plates are sourced from CC0 1.0 Public Domain museum open-access archives (Cleveland Museum of Art & Art Institute of Chicago).",
  assets,
  recommendedCc0Sources: [
    { name: "Cleveland Museum of Art Open Access API", apiUrl: "https://openaccess-api.clevelandart.org/api/artworks/", license: "CC0 1.0 Public Domain" },
    { name: "Art Institute of Chicago Open Access API", apiUrl: "https://api.artic.edu/api/v1/artworks/search", license: "CC0 1.0 Public Domain" },
    { name: "The Metropolitan Museum of Art Open Access API", apiUrl: "https://collectionapi.metmuseum.org/public/collection/v1/search", license: "CC0 1.0 Public Domain" },
  ],
};

fs.writeFileSync(PROVENANCE_PATH, JSON.stringify(ledger, null, 2) + "\n", "utf8");
console.log(`\nSaved ${assets.length} CC0 museum artworks and updated ${PROVENANCE_PATH}`);
