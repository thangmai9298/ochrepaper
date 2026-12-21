import fs from "node:fs";
import path from "node:path";

/**
 * Queries CC0 / Public Domain museum artworks from Art Institute of Chicago API
 * and The Met Open Access API. Safe --dry-run default validates media-provenance.json offline.
 *
 * Live usage:
 *   node scripts/fetch-cc0-artworks.mjs --query "botanical watercolor" --limit 5
 */
const ROOT = process.cwd();
const PROVENANCE_PATH = path.join(ROOT, "content", "media-provenance.json");
const args = process.argv.slice(2);
const isDryRun = args.includes("--dry-run") || args.length === 0;

function readArg(flag, fallback) {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
}

if (isDryRun) {
  const ledger = JSON.parse(fs.readFileSync(PROVENANCE_PATH, "utf8"));
  if (!Array.isArray(ledger.assets) || ledger.assets.length === 0) {
    console.error("content/media-provenance.json has no tracked assets.");
    process.exit(1);
  }
  for (const asset of ledger.assets) {
    if (!asset.file || !asset.license || !asset.attribution) {
      console.error("Invalid provenance entry:", asset);
      process.exit(1);
    }
    const diskPath = path.join(ROOT, asset.file);
    if (!fs.existsSync(diskPath)) {
      console.error(`Missing asset referenced in provenance ledger: ${asset.file}`);
      process.exit(1);
    }
  }
  console.log(
    `CC0 provenance dry-run PASSED: ${ledger.assets.length} active assets verified, ${ledger.recommendedCc0Sources.length} museum APIs configured.`
  );
  process.exit(0);
}

const query = readArg("--query", "botanical watercolor");
const limit = Number(readArg("--limit", "5"));

async function fetchArtInstitute(q, n) {
  const url = `https://api.artic.edu/api/v1/artworks/search?q=${encodeURIComponent(q)}&query[term][is_public_domain]=true&fields=id,title,artist_display,date_display,image_id,thumbnail&limit=${n}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`AIC API error ${res.status}`);
  const json = await res.json();
  const iiifBase = json.config?.iiif_url || "https://www.artic.edu/iiif/2";
  return (json.data || [])
    .filter((item) => item.image_id)
    .map((item) => ({
      source: "Art Institute of Chicago",
      license: "CC0 1.0 Public Domain",
      title: item.title,
      artist: item.artist_display,
      date: item.date_display,
      imageUrl: `${iiifBase}/${item.image_id}/full/1200,/0/default.jpg`,
      sourceUrl: `https://www.artic.edu/artworks/${item.id}`,
    }));
}

async function fetchMet(q, n) {
  const searchUrl = `https://collectionapi.metmuseum.org/public/collection/v1/search?hasImages=true&isPublicDomain=true&q=${encodeURIComponent(q)}`;
  const searchRes = await fetch(searchUrl);
  if (!searchRes.ok) throw new Error(`Met API error ${searchRes.status}`);
  const searchJson = await searchRes.json();
  const ids = (searchJson.objectIDs || []).slice(0, n);
  const out = [];
  for (const id of ids) {
    const objRes = await fetch(
      `https://collectionapi.metmuseum.org/public/collection/v1/objects/${id}`
    );
    if (!objRes.ok) continue;
    const obj = await objRes.json();
    if (obj.isPublicDomain && obj.primaryImage) {
      out.push({
        source: "The Metropolitan Museum of Art",
        license: "CC0 1.0 Public Domain",
        title: obj.title,
        artist: obj.artistDisplayName || "Unknown Artist",
        date: obj.objectDate,
        imageUrl: obj.primaryImage,
        sourceUrl: obj.objectURL,
      });
    }
  }
  return out;
}

const [aicResults, metResults] = await Promise.all([
  fetchArtInstitute(query, limit),
  fetchMet(query, Math.min(3, limit)),
]);

console.log(JSON.stringify({ query, results: [...aicResults, ...metResults] }, null, 2));
