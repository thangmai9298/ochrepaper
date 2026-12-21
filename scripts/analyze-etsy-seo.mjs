import fs from "node:fs";
import path from "node:path";

/**
 * Etsy SEO weighted analyzer matching the etsy-seo skill rubric:
 * Title 30% | Tags 25% (13 tags, <=20 chars each) | Description 20% | Attributes 15% | Images 10%
 */
const ROOT = process.cwd();
const LISTINGS_PATH = path.join(ROOT, "content", "etsy-listings.json");
const FORBIDDEN_CROSS_LINKS = ["truetally", "solismode"];

const payload = JSON.parse(fs.readFileSync(LISTINGS_PATH, "utf8"));
const listings = payload.listings || [];

if (listings.length === 0) {
  console.error("No listings found in content/etsy-listings.json");
  process.exit(1);
}

let failed = false;

console.log(`\n🔍 OchrePaper Etsy SEO Audit (${listings.length} listings)\n`);

for (const item of listings) {
  const issues = [];

  // 1. Title score (30%)
  let titleScore = 100;
  const titleLen = (item.title || "").length;
  if (titleLen < 100) {
    titleScore -= 25;
    issues.push(`Title too short (${titleLen}/140 chars)`);
  } else if (titleLen > 140) {
    titleScore -= 40;
    issues.push(`Title exceeds Etsy 140-char limit (${titleLen}/140)`);
  }
  if (!item.title.includes(",")) {
    titleScore -= 15;
    issues.push("Title should segment keyword phrases cleanly");
  }

  // 2. Tags score (25%)
  let tagsScore = 100;
  const tags = Array.isArray(item.tags) ? item.tags : [];
  if (tags.length !== 13) {
    tagsScore -= Math.abs(13 - tags.length) * 10;
    issues.push(`Expected 13 tags, found ${tags.length}`);
  }
  const seen = new Set();
  for (const tag of tags) {
    if (tag.length > 20) {
      tagsScore -= 20;
      issues.push(`Tag exceeds 20 chars: "${tag}" (${tag.length})`);
    }
    if (!tag.includes(" ")) {
      tagsScore -= 10;
      issues.push(`Single-word generic tag discouraged: "${tag}"`);
    }
    if (seen.has(tag.toLowerCase())) {
      tagsScore -= 15;
      issues.push(`Duplicate tag: "${tag}"`);
    }
    seen.add(tag.toLowerCase());
  }

  // 3. Description score (20%)
  let descScore = 100;
  const desc = item.description || "";
  const first160 = desc.slice(0, 160).toLowerCase();
  if (desc.length < 300) {
    descScore -= 30;
    issues.push(`Description too brief (${desc.length} chars)`);
  }
  const coreKeywords = ["2:3", "print", "ochre", "earth", "frame", "swatch", "wall", "ratio"];
  const hitCount = coreKeywords.filter((kw) => first160.includes(kw)).length;
  if (hitCount < 2) {
    descScore -= 25;
    issues.push("First 160 chars lack sufficient target keywords");
  }

  // 4. Attributes score (15%)
  let attrScore = 100;
  const attrKeys = Object.keys(item.attributes || {});
  if (attrKeys.length < 6) {
    attrScore -= 25;
    issues.push(`Incomplete attributes (${attrKeys.length}/6+ recommended)`);
  }

  // 5. Images score (10%)
  let imgScore = 100;
  const imgs = Array.isArray(item.images) ? item.images : [];
  if (imgs.length < 8) {
    imgScore -= 20;
    issues.push(`Fewer than 8 listing image slots planned (${imgs.length}/10)`);
  }

  // Cross-site isolation check
  const rawLower = JSON.stringify(item).toLowerCase();
  for (const forbidden of FORBIDDEN_CROSS_LINKS) {
    if (rawLower.includes(forbidden)) {
      issues.push(`Forbidden cross-site reference "${forbidden}" found!`);
      failed = true;
    }
  }

  titleScore = Math.max(0, titleScore);
  tagsScore = Math.max(0, tagsScore);
  descScore = Math.max(0, descScore);
  attrScore = Math.max(0, attrScore);
  imgScore = Math.max(0, imgScore);

  const total = Math.round(
    titleScore * 0.3 +
      tagsScore * 0.25 +
      descScore * 0.2 +
      attrScore * 0.15 +
      imgScore * 0.1
  );

  const status = total >= 90 && issues.length === 0 ? "PASS" : total >= 90 ? "WARN" : "FAIL";
  console.log(
    `  [${status}] ${item.id}: ${total}/100 (Title ${titleScore} · Tags ${tagsScore} [${tags.length}/13] · Desc ${descScore} · Attr ${attrScore} · Img ${imgScore})`
  );
  if (issues.length > 0) {
    issues.forEach((msg) => console.log(`         - ${msg}`));
  }
  if (total < 90 || tags.length !== 13 || tags.some((t) => t.length > 20)) {
    failed = true;
  }
}

if (failed) {
  console.error("\nOchrePaper Etsy SEO Audit FAILED.");
  process.exit(1);
}

console.log("\nOchrePaper Etsy SEO Audit PASSED (all listings >= 90/100, 13 tags <=20 chars).");
