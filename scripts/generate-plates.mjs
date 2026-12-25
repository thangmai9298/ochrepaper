import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.join(process.cwd(), "public", "images", "articles");
fs.mkdirSync(OUT_DIR, { recursive: true });

/* Vivid Risograph-style broadsheet plates matching the It's Nice That editorial direction */
const PLATES = [
  {
    slug: "arches-vs-fabriano-artistico-watercolor-paper",
    label: "100% Cotton · 300 gsm",
    code: "ISO 9706",
    bg: "#FAEAD9",
    palette: ["#2B2B2B", "#C68B3C", "#1E6091", "#FFD519", "#FFFFFF"],
    motif: "layers",
  },
  {
    slug: "best-archival-gouache-brands-studio-comparison",
    label: "Matte Studio Gouache",
    code: "PIGMENT LAB",
    bg: "#1E6091",
    palette: ["#FFD519", "#D95D39", "#FAEAD9", "#8147FF", "#2B2B2B"],
    motif: "strokes",
  },
  {
    slug: "yellow-ochre-py43-vs-raw-sienna-pigment-guide",
    label: "Yellow Ochre · Natural",
    code: "PY43",
    bg: "#FFD519",
    palette: ["#C7943E", "#8E5F20", "#2B2B2B", "#FFFFFF", "#8147FF"],
    motif: "swatches",
  },
  {
    slug: "burnt-sienna-pbr7-vs-red-iron-oxide-pr101",
    label: "Burnt Sienna vs PR101",
    code: "PBr7 · PR101",
    bg: "#A44A3F",
    palette: ["#FAEAD9", "#FFD519", "#2B2B2B", "#D95D39", "#FFFFFF"],
    motif: "swatches",
  },
  {
    slug: "2x3-vertical-print-framing-size-chart",
    label: "2:3 Print Size Chart",
    code: "US · UK · AU",
    bg: "#6B7B3C",
    palette: ["#FAEAD9", "#2B2B2B", "#FFD519", "#FFFFFF", "#8147FF"],
    motif: "frames",
  },
  {
    slug: "museum-glass-archival-mat-board-framing-guide",
    label: "99% UV Museum Glass",
    code: "ISO 18916",
    bg: "#2B2B2B",
    palette: ["#FAEAD9", "#FFD519", "#8147FF", "#1E6091", "#FFFFFF"],
    motif: "frames",
  },
  {
    slug: "warm-ochre-terracotta-botanical-2x3-prints",
    label: "Botanical 2:3 Edition",
    code: "SERIES 01",
    bg: "#C68B3C",
    palette: ["#FAEAD9", "#A44A3F", "#2B2B2B", "#6B7B3C", "#FFFFFF"],
    motif: "botanical",
  },
  {
    slug: "minimalist-earth-tone-studio-prints-2x3",
    label: "Mineral Arch 2:3",
    code: "SERIES 02",
    bg: "#8147FF",
    palette: ["#FAEAD9", "#FFD519", "#2B2B2B", "#C68B3C", "#FFFFFF"],
    motif: "arch",
  },
];

function renderMotif(plate) {
  const [c1, c2, c3, c4, c5] = plate.palette;
  switch (plate.motif) {
    case "layers":
      return `
        <rect x="90" y="150" width="520" height="740" fill="${c2}"/>
        <rect x="140" y="210" width="520" height="740" fill="${c5}"/>
        <path d="M140 580 C280 460, 480 680, 660 520 L660 950 L140 950 Z" fill="${c3}"/>
        <path d="M140 740 C300 650, 500 810, 660 690 L660 950 L140 950 Z" fill="${c1}"/>
        <circle cx="520" cy="360" r="76" fill="${c4}"/>
      `;
    case "strokes":
      return `
        <rect x="90" y="150" width="620" height="800" fill="${c3}"/>
        <path d="M140 280 C310 210, 510 330, 660 250 L660 440 C490 520, 310 400, 140 480 Z" fill="${c1}"/>
        <path d="M140 500 C300 430, 510 560, 660 480 L660 660 C490 740, 300 620, 140 700 Z" fill="${c2}"/>
        <path d="M140 720 C310 650, 500 780, 660 700 L660 880 C500 940, 310 830, 140 900 Z" fill="${c4}"/>
      `;
    case "swatches":
      return `
        <circle cx="320" cy="380" r="200" fill="${c1}"/>
        <circle cx="500" cy="560" r="190" fill="${c2}"/>
        <circle cx="320" cy="760" r="175" fill="${c4}"/>
        <rect x="110" y="160" width="580" height="780" fill="none" stroke="${c5}" stroke-width="5"/>
      `;
    case "frames":
      return `
        <rect x="105" y="155" width="590" height="790" fill="${c1}"/>
        <rect x="180" y="230" width="440" height="640" fill="${c2}"/>
        <rect x="240" y="295" width="320" height="510" fill="${c4}"/>
        <circle cx="400" cy="465" r="95" fill="${c3}"/>
        <rect x="240" y="625" width="320" height="180" fill="${c5}"/>
      `;
    case "botanical":
      return `
        <rect x="95" y="150" width="610" height="800" fill="${c1}"/>
        <circle cx="400" cy="420" r="185" fill="${c2}"/>
        <path d="M140 950 C200 680, 400 620, 660 720 L660 950 Z" fill="${c3}"/>
        <path d="M402 900 C395 660, 408 480, 412 245" stroke="${c3}" stroke-width="12" fill="none"/>
        <path d="M404 700 C300 660, 240 580, 220 480 C320 515, 375 590, 404 700 Z" fill="${c4}"/>
        <path d="M406 640 C510 590, 575 510, 595 415 C500 455, 435 530, 406 640 Z" fill="${c4}"/>
        <path d="M408 490 C325 450, 280 380, 265 300 C340 335, 385 400, 408 490 Z" fill="${c4}"/>
      `;
    default:
      return `
        <rect x="95" y="150" width="610" height="800" fill="${c1}"/>
        <path d="M165 950 L165 440 A235 235 0 0 1 635 440 L635 950 Z" fill="${c3}"/>
        <path d="M245 950 L245 530 A155 155 0 0 1 555 530 L555 950 Z" fill="${c2}"/>
        <circle cx="400" cy="400" r="80" fill="${c4}"/>
      `;
  }
}

for (const plate of PLATES) {
  const lightText = ["#1E6091", "#A44A3F", "#6B7B3C", "#2B2B2B", "#8147FF", "#C68B3C"].includes(plate.bg);
  const fg = lightText ? "#FFFFFF" : "#2B2B2B";
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1200" width="800" height="1200" role="img" aria-label="${plate.label}">
  <rect width="800" height="1200" fill="${plate.bg}"/>
  <text x="64" y="96" font-family="Helvetica Neue, Arial, sans-serif" font-size="24" letter-spacing="4" fill="${fg}">OCHREPAPER</text>
  <text x="736" y="96" text-anchor="end" font-family="ui-monospace, Menlo, monospace" font-size="22" letter-spacing="2" fill="${fg}">${plate.code}</text>
  ${renderMotif(plate)}
  <rect x="64" y="1020" width="672" height="114" fill="#FFFFFF"/>
  <text x="92" y="1076" font-family="Helvetica Neue, Arial, sans-serif" font-size="34" font-weight="500" letter-spacing="2" fill="#2B2B2B">${plate.label}</text>
  <text x="92" y="1110" font-family="ui-monospace, Menlo, monospace" font-size="18" letter-spacing="1" fill="#676767">2:3 RISOGRAPH STUDIO PLATE</text>
  <rect x="688" y="1044" width="24" height="66" fill="#FFD519"/>
</svg>`;
  fs.writeFileSync(path.join(OUT_DIR, `${plate.slug}.svg`), svg, "utf8");
}

console.log(`Generated ${PLATES.length} vivid Risograph 2:3 SVG plates in ${OUT_DIR}`);
