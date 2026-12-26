import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const ROOT = process.cwd();
const CONTENT_DIR = path.join(ROOT, "content");
const PUBLIC_DIR = path.join(ROOT, "public");
const SILOS = ["supplies", "swatches", "wall-art-guides", "shop"];
const FORBIDDEN_CROSS_LINKS = ["truetally", "solismode"];
const HEX_RE = /^#[0-9A-Fa-f]{6}$/;

const errors = [];
let totalArticles = 0;

for (const silo of SILOS) {
  const dir = path.join(CONTENT_DIR, silo);
  if (!fs.existsSync(dir)) {
    errors.push(`Missing silo directory: content/${silo}`);
    continue;
  }
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
  if (files.length < 2) {
    errors.push(`Silo "${silo}" must have >= 2 MDX articles, found ${files.length}.`);
  }

  for (const file of files) {
    totalArticles += 1;
    const fullPath = path.join(dir, file);
    const raw = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(raw);
    const relLabel = `content/${silo}/${file}`;

    const requiredStrings = [
      "title",
      "description",
      "publishedAt",
      "updatedAt",
      "category",
      "pillar",
      "featuredImage",
      "etsyUrl",
      "zazzleUrl",
    ];
    for (const key of requiredStrings) {
      if (typeof data[key] !== "string" || !data[key].trim()) {
        errors.push(`${relLabel}: missing or empty string "${key}".`);
      }
    }

    if (typeof data.description === "string") {
      const len = data.description.length;
      if (len < 140 || len > 160) {
        errors.push(`${relLabel}: description must be 140-160 chars (got ${len}).`);
      }
    }

    if (data.category !== silo) {
      errors.push(`${relLabel}: category "${data.category}" does not match silo "${silo}".`);
    }

    if (typeof data.featuredImage === "string") {
      const cleanRel = data.featuredImage.replace(/^\//, "");
      const imgPath = path.join(PUBLIC_DIR, cleanRel);
      const ext = path.extname(cleanRel).toLowerCase();
      if (![".jpg", ".jpeg", ".png", ".webp"].includes(ext)) {
        errors.push(`${relLabel}: featuredImage must be a real raster image (.jpg/.jpeg/.png/.webp), got "${ext || "none"}".`);
      } else if (!fs.existsSync(imgPath)) {
        errors.push(`${relLabel}: featuredImage missing on disk at ${imgPath}.`);
      } else if (fs.statSync(imgPath).size < 5120) {
        errors.push(`${relLabel}: featuredImage too small (< 5 KB) at ${imgPath}.`);
      }
    }

    if (!Array.isArray(data.tags) || data.tags.length < 3) {
      errors.push(`${relLabel}: tags must be an array with >= 3 items.`);
    }

    if (typeof data.affiliateDisclosure !== "boolean") {
      errors.push(`${relLabel}: affiliateDisclosure must be a boolean.`);
    }

    if (!Array.isArray(data.paletteHex) || data.paletteHex.length < 3) {
      errors.push(`${relLabel}: paletteHex must have >= 3 hex codes.`);
    } else {
      for (const hex of data.paletteHex) {
        if (typeof hex !== "string" || !HEX_RE.test(hex)) {
          errors.push(`${relLabel}: invalid hex code "${hex}" in paletteHex.`);
        }
      }
    }

    if (!Array.isArray(data.faq) || data.faq.length < 3) {
      errors.push(`${relLabel}: faq must have >= 3 items.`);
    } else {
      data.faq.forEach((item, idx) => {
        if (!item?.question || !item?.answer) {
          errors.push(`${relLabel}: faq[${idx}] missing question or answer.`);
        }
      });
    }

    const lowerBody = raw.toLowerCase();
    for (const forbidden of FORBIDDEN_CROSS_LINKS) {
      if (lowerBody.includes(forbidden)) {
        errors.push(`${relLabel}: forbidden cross-site reference "${forbidden}" found!`);
      }
    }

    if (content.trim().length < 800) {
      errors.push(`${relLabel}: article body seems too short (${content.trim().length} chars).`);
    }
  }
}

// Check src/ for accidental cross-site references
function scanDir(dirPath) {
  for (const entry of fs.readdirSync(dirPath, { withFileTypes: true })) {
    const p = path.join(dirPath, entry.name);
    if (entry.isDirectory()) {
      scanDir(p);
    } else if (/\.(ts|tsx|js|mjs|css)$/.test(entry.name)) {
      const txt = fs.readFileSync(p, "utf8").toLowerCase();
      for (const forbidden of FORBIDDEN_CROSS_LINKS) {
        if (txt.includes(forbidden)) {
          errors.push(`${path.relative(ROOT, p)}: forbidden cross-site reference "${forbidden}" found!`);
        }
      }
    }
  }
}
scanDir(path.join(ROOT, "src"));

if (errors.length > 0) {
  console.error("OchrePaper validation FAILED:\n" + errors.map((e) => `  - ${e}`).join("\n"));
  process.exit(1);
}

console.log(`OchrePaper validation PASSED: ${totalArticles}/${SILOS.length * 2} articles valid across ${SILOS.length} silos, zero cross-site links.`);
