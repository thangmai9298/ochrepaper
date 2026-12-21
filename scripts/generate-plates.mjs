import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.join(process.cwd(), "public", "images", "articles");
fs.mkdirSync(OUT_DIR, { recursive: true });

const PLATES = [
  {
    slug: "arches-vs-fabriano-artistico-watercolor-paper",
    label: "100% Cotton Rag · 300 gsm",
    code: "ISO 9706",
    palette: ["#F3EDE2", "#E6D8C3", "#C68B3C", "#6E5846", "#2C221E"],
    motif: "layers",
  },
  {
    slug: "best-archival-gouache-brands-studio-comparison",
    label: "Matte Studio Gouache",
    code: "PIGMENT STUDY",
    palette: ["#B85D3B", "#C89D46", "#4F6D6A", "#EDE5D8", "#2B2523"],
    motif: "strokes",
  },
  {
    slug: "yellow-ochre-py43-vs-raw-sienna-pigment-guide",
    label: "Yellow Ochre · Natural Earth",
    code: "PY43",
    palette: ["#C7943E", "#D9B05B", "#A8742B", "#E8DCC4", "#3A2E25"],
    motif: "swatches",
  },
  {
    slug: "burnt-sienna-pbr7-vs-red-iron-oxide-pr101",
    label: "Burnt Sienna vs Red Oxide",
    code: "PBr7 · PR101",
    palette: ["#9E4A2F", "#B85C3A", "#733726", "#D69E7E", "#2F2623"],
    motif: "swatches",
  },
  {
    slug: "2x3-vertical-print-framing-size-chart",
    label: "US · UK · CA · AU Ratios",
    code: "2:3 CHART",
    palette: ["#D8CBB8", "#9E7E5D", "#4E463F", "#F5F1EB", "#26211E"],
    motif: "frames",
  },
  {
    slug: "museum-glass-archival-mat-board-framing-guide",
    label: "99% UV Glazing · Cotton Mat",
    code: "ISO 18916",
    palette: ["#E6E2DC", "#B9A996", "#6D6A65", "#2F3538", "#C89B54"],
    motif: "frames",
  },
  {
    slug: "warm-ochre-terracotta-botanical-2x3-prints",
    label: "Botanical Edition · 2:3 Print",
    code: "COLLECTION 01",
    palette: ["#C68B3C", "#A44A3F", "#E8DCC8", "#6C7259", "#2C221E"],
    motif: "botanical",
  },
  {
    slug: "minimalist-earth-tone-studio-prints-2x3",
    label: "Mineral Study · 2:3 Print",
    code: "COLLECTION 02",
    palette: ["#B78A4A", "#8B4A34", "#5C5148", "#EFE8DC", "#241E1B"],
    motif: "arch",
  },
];

function renderMotif(plate) {
  const [c1, c2, c3, c4, c5] = plate.palette;
  switch (plate.motif) {
    case "layers":
      return `
        <rect x="115" y="180" width="490" height="690" rx="14" fill="${c2}" opacity="0.9"/>
        <rect x="155" y="220" width="490" height="690" rx="14" fill="${c1}" stroke="${c4}" stroke-width="2" opacity="0.96"/>
        <path d="M180 560 C310 470, 480 650, 620 510 L620 885 L180 885 Z" fill="${c3}" opacity="0.75"/>
        <path d="M180 690 C320 620, 490 740, 620 650 L620 885 L180 885 Z" fill="${c4}" opacity="0.62"/>
      `;
    case "strokes":
      return `
        <rect x="120" y="170" width="560" height="750" rx="20" fill="${c4}" stroke="${c5}" stroke-width="1.5" opacity="0.9"/>
        <path d="M190 310 C320 260, 490 340, 610 290 L610 440 C470 495, 310 415, 190 465 Z" fill="${c1}" opacity="0.92"/>
        <path d="M180 495 C315 445, 485 520, 615 470 L615 620 C480 675, 315 595, 180 645 Z" fill="${c2}" opacity="0.9"/>
        <path d="M195 680 C330 630, 475 710, 605 660 L605 805 C470 855, 330 785, 195 835 Z" fill="${c3}" opacity="0.9"/>
      `;
    case "swatches":
      return `
        <circle cx="315" cy="390" r="190" fill="${c1}" opacity="0.92"/>
        <circle cx="485" cy="545" r="175" fill="${c2}" opacity="0.82"/>
        <circle cx="350" cy="725" r="165" fill="${c3}" opacity="0.88"/>
        <rect x="130" y="180" width="540" height="740" rx="18" fill="none" stroke="${c5}" stroke-width="2" opacity="0.22"/>
      `;
    case "frames":
      return `
        <rect x="125" y="185" width="550" height="750" fill="${c4}" stroke="${c3}" stroke-width="22"/>
        <rect x="200" y="260" width="400" height="600" fill="${c1}" stroke="${c2}" stroke-width="3"/>
        <rect x="255" y="325" width="290" height="470" fill="${c2}" opacity="0.86"/>
        <path d="M255 625 C350 535, 455 655, 545 555 L545 795 L255 795 Z" fill="${c5}" opacity="0.55"/>
        <circle cx="400" cy="455" r="78" fill="${c4}" opacity="0.72"/>
      `;
    case "botanical":
      return `
        <rect x="120" y="175" width="560" height="760" rx="12" fill="${c3}" stroke="${c5}" stroke-width="1.5" opacity="0.85"/>
        <circle cx="400" cy="430" r="170" fill="${c1}" opacity="0.78"/>
        <path d="M180 935 C220 710, 390 650, 620 735 L620 935 Z" fill="${c2}" opacity="0.88"/>
        <path d="M402 885 C395 660, 405 495, 412 275" stroke="${c5}" stroke-width="8" stroke-linecap="round" fill="none"/>
        <path d="M404 710 C320 670, 270 605, 250 520 C330 550, 375 610, 404 710 Z" fill="${c4}" opacity="0.92"/>
        <path d="M406 655 C490 610, 545 550, 565 465 C485 495, 435 560, 406 655 Z" fill="${c4}" opacity="0.92"/>
        <path d="M408 530 C335 495, 295 435, 285 360 C350 390, 385 445, 408 530 Z" fill="${c4}" opacity="0.9"/>
        <path d="M410 475 C478 440, 520 385, 535 320 C470 350, 432 405, 410 475 Z" fill="${c4}" opacity="0.9"/>
      `;
    default:
      return `
        <path d="M165 900 L165 440 A235 235 0 0 1 635 440 L635 900 Z" fill="${c1}" opacity="0.9"/>
        <path d="M245 900 L245 540 A155 155 0 0 1 555 540 L555 900 Z" fill="${c2}" opacity="0.88"/>
        <circle cx="400" cy="405" r="78" fill="${c3}" opacity="0.8"/>
        <line x1="165" y1="690" x2="635" y2="690" stroke="${c4}" stroke-width="4" opacity="0.85"/>
      `;
  }
}

for (const plate of PLATES) {
  const [c1, , , , c5] = plate.palette;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1200" width="800" height="1200" role="img" aria-label="${plate.label}">
  <defs>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
      <feComponentTransfer>
        <feFuncA type="table" tableValues="0 0.045"/>
      </feComponentTransfer>
    </filter>
    <linearGradient id="bg" x1="0" y1="0" x2="0.4" y2="1">
      <stop offset="0%" stop-color="#F7F1E7"/>
      <stop offset="100%" stop-color="#EAE0D1"/>
    </linearGradient>
  </defs>
  <rect width="800" height="1200" fill="url(#bg)"/>
  <rect x="44" y="44" width="712" height="1112" rx="18" fill="none" stroke="#C8B8A2" stroke-width="2"/>
  <text x="80" y="106" font-family="ui-monospace, Menlo, monospace" font-size="22" letter-spacing="4" fill="#6E5846">OCHREPAPER · STUDIO PLATE</text>
  <text x="720" y="106" text-anchor="end" font-family="ui-monospace, Menlo, monospace" font-size="22" font-weight="600" letter-spacing="2" fill="${c1 === '#E6E2DC' ? c5 : c1}">${plate.code}</text>
  ${renderMotif(plate)}
  <g transform="translate(80, 1020)">
    <text x="0" y="0" font-family="Georgia, serif" font-size="38" font-weight="600" fill="#2C221E">${plate.label}</text>
    <g transform="translate(0, 32)">
      ${plate.palette
        .map(
          (hex, idx) =>
            `<circle cx="${18 + idx * 48}" cy="18" r="16" fill="${hex}" stroke="#2C221E" stroke-opacity="0.2" stroke-width="1.5"/>`
        )
        .join("\n      ")}
    </g>
    <text x="640" y="56" text-anchor="end" font-family="ui-monospace, Menlo, monospace" font-size="20" letter-spacing="2" fill="#6E5846">2:3 ARCHIVAL</text>
  </g>
  <rect width="800" height="1200" filter="url(#grain)" opacity="0.9"/>
</svg>`;
  fs.writeFileSync(path.join(OUT_DIR, `${plate.slug}.svg`), svg, "utf8");
}

console.log(`Generated ${PLATES.length} vertical 2:3 SVG studio plates in ${OUT_DIR}`);
