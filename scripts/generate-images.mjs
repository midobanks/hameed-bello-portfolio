import sharp from "sharp";
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "../");
const PUBLIC = path.join(ROOT, "public");
const PHOTO = path.join(ROOT, "biz causual.png");

const FONT = "'Segoe UI', Arial, sans-serif";
const SNOW = "#ffffff";
const PAPER = "#f4f4f5";
const CLOUD = "#ececee";
const OBSIDIAN = "#09090b";
const SLATE = "#27272a";
const IRON = "#3f3f46";
const STEEL = "#52525b";
const FOG = "#71717a";
const MIST = "#d4d4d8";
const EMBER = "#ff5a00";
const MAGENTA = "#fe45e2";

const esc = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/'/g, "&apos;")
    .replace(/"/g, "&quot;");

const grain = `<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0"/></filter>`;

function frame(w, h) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs>${grain}</defs>`;
}

/* ------------------------------------------------------------------ */
/* Case study cover motifs (480x480 art centred on a group)            */
/* ------------------------------------------------------------------ */

function motif(slug) {
  const main = `fill="${IRON}"`;
  const stroke = `stroke="${OBSIDIAN}"`;
  switch (slug) {
    case "zakahnisab":
      return `<g transform="translate(240,240)">
        <circle r="185" fill="none" ${stroke} stroke-opacity="0.18" stroke-width="1.5"/>
        <circle r="125" fill="none" ${stroke} stroke-opacity="0.3" stroke-width="1.5"/>
        <circle cx="-150" cy="95" r="6" ${main} stroke-opacity="0.9"/>
        <circle cx="160" cy="-95" r="6" ${main} stroke-opacity="0.9"/>
        <circle cx="130" cy="140" r="6" ${main} stroke-opacity="0.9"/>
        <circle r="58" fill="${MAGENTA}"/>
        <circle r="58" fill="none" ${stroke} stroke-opacity="0.4" stroke-width="1.5"/>
        <circle r="20" fill="${SNOW}"/>
        <rect x="-40" y="-40" width="80" height="80" rx="14" fill="none" ${stroke} stroke-opacity="0.5" stroke-width="1.5"/>
        <rect x="-28" y="-28" width="56" height="56" rx="10" fill="none" ${stroke} stroke-opacity="0.25" stroke-width="1.5"/>
      </g>`;
    case "nis":
      return `<g transform="translate(240,240)">
        <rect x="-150" y="-185" width="300" height="370" rx="16" fill="${SNOW}" ${stroke} stroke-opacity="0.35" stroke-width="1.5"/>
        <rect x="-100" y="-125" width="200" height="16" rx="8" fill="${MIST}"/>
        <rect x="-100" y="-75" width="160" height="16" rx="8" fill="${CLOUD}"/>
        <rect x="-100" y="-35" width="185" height="16" rx="8" fill="${CLOUD}"/>
        <rect x="-100" y="5" width="125" height="16" rx="8" fill="${CLOUD}"/>
        <path d="M-78 138 h58 v42 h46" stroke="${EMBER}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="-150" y1="88" x2="150" y2="88" stroke="${OBSIDIAN}" stroke-opacity="0.15"/>
      </g>`;
    case "amazon":
      return `<g transform="translate(240,240)">
        <rect x="-150" y="-150" width="300" height="150" rx="10" fill="${SNOW}" ${stroke} stroke-opacity="0.35" stroke-width="1.5"/>
        <rect x="-150" y="-150" width="300" height="40" rx="10" fill="${MIST}"/>
        <line x1="-150" y1="-128" x2="150" y2="-128" stroke="${EMBER}" stroke-width="5"/>
        <rect x="-110" y="-20" width="220" height="150" rx="10" fill="${CLOUD}" ${stroke} stroke-opacity="0.3" stroke-width="1.5"/>
        <rect x="-110" y="-20" width="220" height="36" rx="10" fill="${MIST}"/>
        <line x1="-110" y1="-2" x2="110" y2="-2" stroke="${EMBER}" stroke-width="5"/>
        <path d="M-150 150 h300" stroke="${OBSIDIAN}" stroke-opacity="0.25" stroke-width="2" stroke-dasharray="10 10"/>
      </g>`;
    case "renteasy":
      return `<g transform="translate(240,240)">
        <path d="M-190 70 L0 -170 L190 70 Z" stroke="${OBSIDIAN}" stroke-width="2.5" fill="none" stroke-linejoin="round"/>
        <rect x="-125" y="70" width="250" height="165" rx="6" fill="${SNOW}" ${stroke} stroke-opacity="0.35" stroke-width="1.5"/>
        <rect x="-42" y="110" width="84" height="125" rx="4" fill="${CLOUD}"/>
        <rect x="-52" y="105" width="104" height="16" rx="4" fill="${EMBER}"/>
        <circle cx="138" cy="42" r="34" fill="none" stroke="${OBSIDIAN}" stroke-width="2"/>
        <circle cx="138" cy="42" r="8" fill="${EMBER}"/>
        <line x1="138" y1="8" x2="138" y2="-4" stroke="${OBSIDIAN}" stroke-width="2.5"/>
      </g>`;
    case "wise":
      return `<g transform="translate(240,240)">
        <circle cx="0" cy="0" r="190" fill="none" ${stroke} stroke-opacity="0.18" stroke-width="1.5"/>
        <ellipse cx="0" cy="0" rx="190" ry="72" fill="none" ${stroke} stroke-opacity="0.18" stroke-width="1.5"/>
        <path d="M-160 165 Q0 -125 165 55" stroke="${OBSIDIAN}" stroke-width="3" fill="none"/>
        <path d="M-160 165 L-118 162 M-160 165 L-156 122" stroke="${OBSIDIAN}" stroke-width="3" fill="none" stroke-linecap="round"/>
        <circle cx="165" cy="55" r="11" fill="${EMBER}"/>
        <circle cx="165" cy="55" r="4" fill="${SNOW}"/>
        <circle cx="-70" cy="-130" r="6" ${main} stroke-opacity="0.8"/>
        <circle cx="95" cy="-130" r="6" ${main} stroke-opacity="0.8"/>
      </g>`;
    case "kindervest":
      return `<g transform="translate(240,240)">
        <path d="M-170 10 Q-60 -80 0 -20 Q60 -80 170 10 L170 170 Q60 80 0 140 Q-60 80 -170 170 Z" fill="${SNOW}" ${stroke} stroke-opacity="0.35" stroke-width="1.5"/>
        <line x1="0" y1="-20" x2="0" y2="140" stroke="${EMBER}" stroke-width="4"/>
        <path d="M-120 30 q-60 -50 0 -90 q30 20 0 45" stroke="${OBSIDIAN}" stroke-opacity="0.4" stroke-width="2" fill="none"/>
        <path d="M120 30 q60 -50 0 -90 q-30 20 0 45" stroke="${OBSIDIAN}" stroke-opacity="0.4" stroke-width="2" fill="none"/>
        <circle cx="150" cy="-100" r="46" fill="none" stroke="${OBSIDIAN}" stroke-width="2.5"/>
        <rect x="134" y="-116" width="32" height="32" rx="5" fill="${EMBER}"/>
        <rect x="142" y="-108" width="16" height="16" fill="${SNOW}"/>
      </g>`;
    case "just-eat":
      return `<g transform="translate(240,240)">
        <path d="M-120 -10 Q-130 -130 -40 -150 Q40 -170 95 -115 Q150 -70 130 20 L120 175 L-100 175 L-120 -10 Z" fill="${SNOW}" ${stroke} stroke-opacity="0.35" stroke-width="1.5"/>
        <rect x="-70" y="-95" width="140" height="52" rx="10" fill="${CLOUD}"/>
        <path d="M-85 -50 C -40 -105 45 -105 90 -50" stroke="${OBSIDIAN}" stroke-opacity="0.4" stroke-width="2" fill="none" stroke-dasharray="5 7"/>
        <circle cx="-42" cy="55" r="7" fill="${EMBER}"/>
        <circle cx="42" cy="55" r="7" fill="${EMBER}"/>
        <line x1="-60" y1="115" x2="-14" y2="115" stroke="${OBSIDIAN}" stroke-opacity="0.35" stroke-width="2.5"/>
        <line x1="-60" y1="135" x2="26" y2="135" stroke="${OBSIDIAN}" stroke-opacity="0.35" stroke-width="2.5"/>
      </g>`;
    case "piggyvest":
      return `<g transform="translate(240,240)">
        <ellipse cx="0" cy="35" rx="155" ry="120" fill="${SNOW}" ${stroke} stroke-opacity="0.4" stroke-width="1.5"/>
        <path d="M55 -40 Q95 -120 160 -95 Q125 -40 90 -45 Z" fill="${SNOW}" ${stroke} stroke-opacity="0.4" stroke-width="1.5"/>
        <rect x="-30" y="-70" width="60" height="15" rx="7" fill="${CLOUD}"/>
        <circle cx="-72" cy="35" r="9" fill="${OBSIDIAN}" stroke-opacity="0.9"/>
        <circle cx="72" cy="35" r="9" fill="${OBSIDIAN}" stroke-opacity="0.9"/>
        <circle cx="0" cy="18" r="24" fill="${CLOUD}" stroke="${OBSIDIAN}" stroke-width="2"/>
        <text x="0" y="29" text-anchor="middle" font-family="${FONT}" font-size="30" font-weight="600" fill="${OBSIDIAN}">₦</text>
        <path d="M0 150 q0 34 26 52" stroke="${EMBER}" stroke-width="4" fill="none" stroke-linecap="round"/>
        <circle cx="30" cy="206" r="8" fill="${EMBER}"/>
      </g>`;
    case "whatsapp":
      return `<g transform="translate(240,240)">
        <rect x="-165" y="-145" width="220" height="150" rx="26" fill="${SNOW}" ${stroke} stroke-opacity="0.4" stroke-width="1.5"/>
        <path d="M-62 5 L-62 85 L4 5 Z" fill="${SNOW}" ${stroke} stroke-opacity="0.4" stroke-width="1.5"/>
        <circle cx="-100" cy="-85" r="9" fill="${MIST}"/>
        <circle cx="-50" cy="-85" r="9" fill="${MIST}"/>
        <circle cx="0" cy="-85" r="9" fill="${MIST}"/>
        <rect x="45" y="-60" width="180" height="120" rx="26" fill="${IRON}" ${stroke} stroke-opacity="0.3" stroke-width="1.5"/>
        <path d="M160 60 L160 145 L100 60 Z" fill="${IRON}" ${stroke} stroke-opacity="0.3" stroke-width="1.5"/>
        <rect x="90" y="-12" width="88" height="12" rx="6" fill="${SNOW}" fill-opacity="0.75"/>
        <rect x="90" y="18" width="62" height="12" rx="6" fill="${SNOW}" fill-opacity="0.5"/>
      </g>`;
    case "n26-vault":
      return `<g transform="translate(240,240)">
        <circle cx="-55" cy="0" r="150" fill="${SNOW}" ${stroke} stroke-opacity="0.4" stroke-width="1.5"/>
        <circle cx="-55" cy="0" r="100" fill="none" ${stroke} stroke-opacity="0.35" stroke-width="1.5"/>
        <circle cx="-55" cy="0" r="60" fill="${CLOUD}"/>
        <rect x="-72" y="-12" width="34" height="24" rx="6" fill="${OBSIDIAN}" fill-opacity="0.5"/>
        <rect x="95" y="-60" width="110" height="120" rx="12" fill="${IRON}" ${stroke} stroke-opacity="0.3" stroke-width="1.5"/>
        <rect x="95" y="-60" width="110" height="34" rx="12" fill="${EMBER}"/>
        <rect x="115" y="4" width="70" height="14" rx="7" fill="${SNOW}" fill-opacity="0.4"/>
      </g>`;
    case "vr-bank":
      return `<g transform="translate(240,240)">
        <path d="M-190 70 L0 -150 L190 70 Z" stroke="${OBSIDIAN}" stroke-width="2.5" fill="none" stroke-linejoin="round"/>
        <rect x="-135" y="70" width="270" height="125" rx="6" fill="${SNOW}" ${stroke} stroke-opacity="0.35" stroke-width="1.5"/>
        <rect x="-95" y="100" width="42" height="95" fill="${CLOUD}"/>
        <rect x="-21" y="100" width="42" height="95" fill="${CLOUD}"/>
        <rect x="53" y="100" width="42" height="95" fill="${CLOUD}"/>
        <rect x="-95" y="100" width="190" height="14" fill="${EMBER}"/>
        <circle cx="172" cy="-125" r="32" fill="none" stroke="${EMBER}" stroke-width="2.5"/>
        <circle cx="172" cy="-125" r="8" fill="${EMBER}"/>
      </g>`;
    case "carre-mobility":
      return `<g transform="translate(240,240)">
        <path d="M-185 25 Q-185 -70 -85 -70 L-30 -70 L0 -120 L95 -120 L145 -45 L180 -25 L180 45 Q180 65 160 65 L-160 65 Q-185 65 -185 45 Z" fill="${SNOW}" ${stroke} stroke-opacity="0.4" stroke-width="1.5"/>
        <rect x="-30" y="-70" width="22" height="28" fill="${EMBER}"/>
        <rect x="60" y="-68" width="34" height="26" fill="${OBSIDIAN}" fill-opacity="0.18"/>
        <circle cx="-90" cy="95" r="34" fill="${CLOUD}" ${stroke} stroke-opacity="0.3" stroke-width="1.5"/>
        <circle cx="-90" cy="95" r="13" fill="${EMBER}"/>
        <circle cx="90" cy="95" r="34" fill="${CLOUD}" ${stroke} stroke-opacity="0.3" stroke-width="1.5"/>
        <circle cx="90" cy="95" r="13" fill="${EMBER}"/>
        <path d="M-185 -150 h185" stroke="${EMBER}" stroke-width="3.5" stroke-dasharray="12 10"/>
        <path d="M0 -150 h185" stroke="${OBSIDIAN}" stroke-opacity="0.3" stroke-width="2.5"/>
        <circle cx="185" cy="-150" r="9" fill="${EMBER}"/>
      </g>`;
    default:
      return "";
  }
}

function coverSvg({ slug, index, title, sub, accent }) {
  const fs = title.length > 20 ? 44 : title.length > 14 ? 54 : 64;
  return `${frame(1600, 1000)}
  <defs>
    <radialGradient id="bg" cx="${accent ? 20 : 82}%" cy="12%" r="115%">
      <stop offset="0%" stop-color="${SNOW}"/>
      <stop offset="60%" stop-color="${PAPER}"/>
      <stop offset="100%" stop-color="${CLOUD}"/>
    </radialGradient>
    <linearGradient id="line" x1="0" y1="0" x2="1600" y2="0" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${EMBER}"/>
      <stop offset="100%" stop-color="${MAGENTA}"/>
    </linearGradient>
  </defs>
  <rect width="1600" height="1000" fill="url(#bg)"/>
  <rect width="1600" height="1000" filter="url(#grain)"/>
  <rect x="0" y="0" width="1600" height="6" fill="url(#line)" opacity="0.9"/>
  <text x="80" y="200" font-family="${FONT}" font-size="360" font-weight="600" fill="${OBSIDIAN}" fill-opacity="0.05" letter-spacing="20">${esc(index)}</text>
  <g transform="translate(1150,470) scale(1.05)">${motif(slug)}</g>
  <rect x="80" y="80" width="46" height="46" fill="${accent ? MAGENTA : EMBER}"/>
  <rect x="${1600 - 126}" y="80" width="46" height="46" fill="${OBSIDIAN}"/>
  <rect x="80" y="728" width="250" height="120" rx="60" fill="${SNOW}" stroke="${CLOUD}" stroke-width="1.5"/>
  <rect x="104" y="752" width="130" height="24" rx="12" fill="${MIST}"/>
  <rect x="104" y="794" width="96" height="24" rx="12" fill="${EMBER}"/>
  <text x="80" y="${896}" font-family="${FONT}" font-size="${fs}" font-weight="700" fill="${OBSIDIAN}" letter-spacing="-1">${esc(title)}</text>
  <text x="80" y="962" font-family="${FONT}" font-size="24" font-weight="500" fill="${FOG}" letter-spacing="0">${esc(sub)}</text>
</svg>`;
}

const covers = [
  { slug: "zakahnisab", index: "01", title: "ZakahNisab", sub: "AI-enabled financial guidance · 0→1", accent: true },
  { slug: "nis", index: "02", title: "Nigerian Immigration Service", sub: "AI document processing · UX case study", accent: false },
  { slug: "amazon", index: "03", title: "Amazon Shopfloor", sub: "UX audit · Logistics · 60% fewer errors", accent: false },
  { slug: "renteasy", index: "04", title: "RentEasy", sub: "PRD · PropTech · Smart rental platform", accent: false },
  { slug: "wise", index: "05", title: "Wise", sub: "Product teardown · FinTech", accent: true },
  { slug: "kindervest", index: "06", title: "KinderVest", sub: "PRD · Finance · Education", accent: false },
  { slug: "just-eat", index: "07", title: "Just Eat Takeaway", sub: "BRD · FoodTech", accent: false },
  { slug: "piggyvest", index: "08", title: "PiggyVest", sub: "Customer journey map · FinTech", accent: true },
  { slug: "whatsapp", index: "09", title: "WhatsApp", sub: "Product teardown · Messaging", accent: false },
  { slug: "n26-vault", index: "10", title: "N26 Vault", sub: "New feature · FinTech", accent: true },
  { slug: "vr-bank", index: "11", title: "VR Bank", sub: "App transformation · 3x adoption", accent: false },
  { slug: "carre-mobility", index: "12", title: "Carré Mobility", sub: "App redesign · Mobility · 200% growth", accent: false },
];

/* ------------------------------------------------------------------ */
/* Portraits                                                            */
/* ------------------------------------------------------------------ */

function portraitSvg(variant = 0) {
  const layouts = [
    { head: [900, 540, 300], body: [430, 1820], accent: [[96, 96], [1658, 96]] },
    { head: [640, 470, 270], body: [250, 1680], accent: [[120, 1210]] },
    { head: [1180, 560, 290], body: [720, 1740], accent: [[120, 120], [1560, 1010]] },
    { head: [880, 390, 250], body: [360, 1600], accent: [[1560, 120], [120, 1340]] },
  ];
  const l = layouts[variant % layouts.length];
  const [hx, hy, hr] = l.head;
  return `${frame(1200, 1500)}
  <defs>
    <radialGradient id="bg" cx="50%" cy="26%" r="95%">
      <stop offset="0%" stop-color="${SNOW}"/>
      <stop offset="70%" stop-color="${PAPER}"/>
      <stop offset="100%" stop-color="${CLOUD}"/>
    </radialGradient>
    <radialGradient id="bloom" cx="50%" cy="30%" r="50%">
      <stop offset="0%" stop-color="${EMBER}" stop-opacity="0.2"/>
      <stop offset="100%" stop-color="${EMBER}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="body" x1="${hx}" y1="${hy + hr}" x2="${hx}" y2="1500" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${IRON}"/>
      <stop offset="100%" stop-color="${SLATE}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="1500" fill="url(#bg)"/>
  <rect width="1200" height="1500" filter="url(#grain)"/>
  <circle cx="${hx}" cy="${hy}" r="470" fill="url(#bloom)"/>
  <g fill="none" stroke="${OBSIDIAN}" stroke-opacity="0.12">
    <circle cx="${hx}" cy="${hy}" r="${hr + 150}"/>
    <circle cx="${hx}" cy="${hy}" r="${hr + 90}"/>
  </g>
  <path d="M ${l.body[0]} 1500 C ${l.body[0]} ${l.body[1] - 320}, ${hx - hr} ${hy + hr * 0.7}, ${hx - hr} ${hy + hr * 0.5} L ${hx + hr} ${hy + hr * 0.5} C ${hx + hr} ${hy + hr * 0.7}, ${l.body[0] + hr * 3} ${l.body[1] - 320}, ${l.body[0] + hr * 3} 1500 Z" fill="url(#body)"/>
  <circle cx="${hx}" cy="${hy}" r="${hr}" fill="${IRON}"/>
  <circle cx="${hx}" cy="${hy - 26}" r="${hr - 42}" fill="${STEEL}"/>
  <circle cx="${hx}" cy="${hy + hr}" r="${hr}" fill="${SLATE}"/>
  <line x1="${hx}" y1="${hy - hr}" x2="${hx}" y2="${hy + hr}" stroke="${SNOW}" stroke-opacity="0.1" stroke-width="1"/>
  ${l.accent
    .map(
      ([x, y], i) =>
        `<rect x="${x}" y="${y}" width="42" height="42" fill="${i % 2 ? MAGENTA : EMBER}"/>`,
    )
    .join("")}
  <rect x="96" y="1378" width="420" height="5" fill="${EMBER}"/>
  <text x="96" y="1428" font-family="${FONT}" font-size="30" font-weight="700" fill="${OBSIDIAN}" letter-spacing="-0.5">HAMEED BELLO</text>
  <text x="96" y="1468" font-family="${FONT}" font-size="18" font-weight="500" fill="${FOG}" letter-spacing="0">PRODUCT MANAGER &amp; DESIGNER</text>
</svg>`;
}

/* ------------------------------------------------------------------ */
/* Service illustrations (1000x1000)                                    */
/* ------------------------------------------------------------------ */

function serviceSvg(kind) {
  const inner = {
    product: `<g transform="translate(500,500)">
      <circle r="330" fill="none" stroke="${OBSIDIAN}" stroke-opacity="0.1" stroke-width="1.5"/>
      <rect x="-260" y="-130" width="520" height="60" rx="16" fill="${IRON}"/>
      <rect x="-260" y="-50" width="410" height="60" rx="16" fill="${STEEL}"/>
      <rect x="-260" y="30" width="300" height="60" rx="16" fill="${MIST}"/>
      <line x1="-260" y1="-100" x2="260" y2="-100" stroke="${EMBER}" stroke-width="5"/>
      <path d="M0 -330 l16 40 l44 4 l-34 28 l10 44 l-36 -22 l-36 22 l10 -44 l-34 -28 l44 -4 Z" fill="${EMBER}"/>
    </g>`,
    ux: `<g transform="translate(500,500)">
      <rect x="-330" y="-290" width="660" height="580" rx="24" fill="${SNOW}" stroke="${OBSIDIAN}" stroke-opacity="0.3" stroke-width="1.5"/>
      <rect x="-330" y="-290" width="660" height="64" rx="24" fill="${MIST}"/>
      <circle cx="-286" cy="-258" r="9" fill="${OBSIDIAN}" fill-opacity="0.35"/>
      <circle cx="-250" cy="-258" r="9" fill="${OBSIDIAN}" fill-opacity="0.25"/>
      <circle cx="-214" cy="-258" r="9" fill="${OBSIDIAN}" fill-opacity="0.15"/>
      <rect x="-270" y="-180" width="380" height="54" rx="10" fill="${MIST}"/>
      <rect x="-270" y="-90" width="240" height="170" rx="10" fill="${CLOUD}"/>
      <rect x="10" y="-90" width="260" height="70" rx="10" fill="${CLOUD}"/>
      <rect x="10" y="0" width="260" height="22" rx="11" fill="${MIST}"/>
      <rect x="10" y="40" width="200" height="22" rx="11" fill="${MIST}"/>
      <rect x="10" y="80" width="230" height="22" rx="11" fill="${MIST}"/>
      <path d="M250 -330 l0 120 l-44 -60 Z" fill="${EMBER}"/>
    </g>`,
    comm: `<g transform="translate(500,500)">
      <circle cx="500" cy="500" r="330" fill="none" stroke="${OBSIDIAN}" stroke-opacity="0.1" stroke-width="1.5"/>
      <g stroke="${OBSIDIAN}" stroke-opacity="0.3" stroke-width="1.5" fill="none">
        <line x1="360" y1="360" x2="500" y2="500"/>
        <line x1="640" y1="360" x2="500" y2="500"/>
        <line x1="360" y1="640" x2="500" y2="500"/>
        <line x1="640" y1="640" x2="500" y2="500"/>
      </g>
      <rect x="-120" y="-260" width="240" height="150" rx="30" fill="${SNOW}" stroke="${OBSIDIAN}" stroke-opacity="0.35" stroke-width="1.5"/>
      <path d="M-40 -110 L-40 -20 L20 -110 Z" fill="${SNOW}" stroke="${OBSIDIAN}" stroke-opacity="0.35" stroke-width="1.5"/>
      <circle cx="-60" cy="-200" r="10" fill="${OBSIDIAN}" fill-opacity="0.4"/>
      <circle cx="0" cy="-200" r="10" fill="${OBSIDIAN}" fill-opacity="0.4"/>
      <rect x="-120" y="110" width="240" height="150" rx="30" fill="${IRON}" stroke="${OBSIDIAN}" stroke-opacity="0.25" stroke-width="1.5"/>
      <path d="M-40 260 L-40 350 L20 260 Z" fill="${IRON}" stroke="${OBSIDIAN}" stroke-opacity="0.25" stroke-width="1.5"/>
      <rect x="-70" y="155" width="140" height="16" rx="8" fill="${SNOW}" fill-opacity="0.75"/>
      <rect x="-70" y="185" width="100" height="16" rx="8" fill="${SNOW}" fill-opacity="0.5"/>
    </g>`,
    data: `<g transform="translate(500,500)">
      <line x1="-330" y1="240" x2="330" y2="240" stroke="${OBSIDIAN}" stroke-opacity="0.3" stroke-width="1.5"/>
      <rect x="-270" y="100" width="90" height="140" rx="12" fill="${MIST}"/>
      <rect x="-140" y="30" width="90" height="210" rx="12" fill="${CLOUD}"/>
      <rect x="-10" y="-60" width="90" height="300" rx="12" fill="${MIST}"/>
      <rect x="120" y="-150" width="90" height="390" rx="12" fill="${IRON}" stroke="${OBSIDIAN}" stroke-opacity="0.25" stroke-width="1.5"/>
      <path d="M-270 140 q70 -160 160 -20 t180 -160" stroke="${EMBER}" stroke-width="5" fill="none" stroke-dasharray="1 22" stroke-linecap="round"/>
      <circle cx="210" cy="-160" r="14" fill="${EMBER}"/>
      <circle cx="210" cy="-160" r="5" fill="${SNOW}"/>
    </g>`,
  };
  return `${frame(1000, 1000)}
  <defs>
    <radialGradient id="bg" cx="50%" cy="40%" r="90%">
      <stop offset="0%" stop-color="${SNOW}"/>
      <stop offset="100%" stop-color="${PAPER}"/>
    </radialGradient>
  </defs>
  <rect width="1000" height="1000" fill="url(#bg)"/>
  <rect width="1000" height="1000" filter="url(#grain)"/>
  <rect x="0" y="0" width="1000" height="5" fill="${EMBER}"/>
  ${inner[kind]}
</svg>`;
}

/* ------------------------------------------------------------------ */
/* How-I-work icons (320x320)                                           */
/* ------------------------------------------------------------------ */

function iconSvg(kind) {
  const inner = {
    strategy: `<g transform="translate(160,160)">
      <rect x="-130" y="-60" width="260" height="34" rx="10" fill="${IRON}"/>
      <rect x="-130" y="-10" width="190" height="34" rx="10" fill="${STEEL}"/>
      <rect x="-130" y="40" width="120" height="34" rx="10" fill="${MIST}"/>
      <line x1="-130" y1="-43" x2="130" y2="-43" stroke="${EMBER}" stroke-width="4"/>
      <path d="M0 -160 l12 28 l32 3 l-25 20 l7 32 l-26 -15 l-26 15 l7 -32 l-25 -20 l32 -3 Z" fill="${EMBER}"/>
    </g>`,
    design: `<g transform="translate(160,160)">
      <rect x="-140" y="-130" width="280" height="260" rx="18" fill="${SNOW}" stroke="${OBSIDIAN}" stroke-opacity="0.3" stroke-width="1.5"/>
      <rect x="-140" y="-130" width="280" height="40" rx="18" fill="${MIST}"/>
      <rect x="-118" y="-60" width="150" height="28" rx="8" fill="${MIST}"/>
      <rect x="-118" y="-12" width="110" height="80" rx="8" fill="${CLOUD}"/>
      <rect x="16" y="-12" width="100" height="24" rx="8" fill="${MIST}"/>
      <rect x="16" y="28" width="100" height="24" rx="8" fill="${MIST}"/>
      <path d="M110 -160 l0 70 l-28 -36 Z" fill="${EMBER}"/>
    </g>`,
    data: `<g transform="translate(160,160)">
      <line x1="-140" y1="120" x2="140" y2="120" stroke="${OBSIDIAN}" stroke-opacity="0.3" stroke-width="1.5"/>
      <rect x="-120" y="40" width="44" height="80" rx="8" fill="${MIST}"/>
      <rect x="-60" y="0" width="44" height="120" rx="8" fill="${CLOUD}"/>
      <rect x="0" y="-50" width="44" height="170" rx="8" fill="${MIST}"/>
      <rect x="60" y="-110" width="44" height="230" rx="8" fill="${IRON}"/>
      <path d="M-120 70 q34 -90 80 -10 t84 -90" stroke="${EMBER}" stroke-width="4" fill="none" stroke-dasharray="1 10" stroke-linecap="round"/>
    </g>`,
  };
  return `${frame(320, 320)}
  <defs>
    <radialGradient id="bg" cx="50%" cy="40%" r="90%">
      <stop offset="0%" stop-color="${SNOW}"/>
      <stop offset="100%" stop-color="${PAPER}"/>
    </radialGradient>
  </defs>
  <rect width="320" height="320" fill="url(#bg)"/>
  <rect width="320" height="320" filter="url(#grain)"/>
  ${inner[kind]}
</svg>`;
}

/* ------------------------------------------------------------------ */
/* Side project thumbnails (640x400)                                    */
/* ------------------------------------------------------------------ */

function projectSvg(slug) {
  const art = motif(slug === "shiftplan" ? "n26-vault" : slug);
  const labels = {
    zakahnisab: "ZakahNisab",
    sortinghero: "SortingHero",
    kindervest: "KinderVest",
    shiftplan: "Shift Planning",
  };
  return `${frame(640, 400)}
  <defs>
    <radialGradient id="bg" cx="30%" cy="20%" r="120%">
      <stop offset="0%" stop-color="${SNOW}"/>
      <stop offset="100%" stop-color="${CLOUD}"/>
    </radialGradient>
  </defs>
  <rect width="640" height="400" fill="url(#bg)"/>
  <rect width="640" height="400" filter="url(#grain)"/>
  <rect x="0" y="0" width="640" height="5" fill="${EMBER}"/>
  <g transform="translate(430,230) scale(0.62)">${art}</g>
  <text x="44" y="316" font-family="${FONT}" font-size="34" font-weight="700" fill="${OBSIDIAN}" letter-spacing="-0.5">${esc(labels[slug])}</text>
  <text x="44" y="352" font-family="${FONT}" font-size="16" font-weight="500" fill="${FOG}">SIDE PROJECT</text>
  <rect x="44" y="80" width="34" height="34" fill="${EMBER}"/>
</svg>`;
}

/* ------------------------------------------------------------------ */
/* OG image                                                             */
/* ------------------------------------------------------------------ */

function ogSvg() {
  return `${frame(1200, 630)}
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1200" y2="630" gradientUnits="userSpaceOnUse">
      <stop offset="0%" stop-color="${SNOW}"/>
      <stop offset="100%" stop-color="${CLOUD}"/>
    </linearGradient>
    <radialGradient id="bloom" cx="85%" cy="20%" r="55%">
      <stop offset="0%" stop-color="${MAGENTA}" stop-opacity="0.22"/>
      <stop offset="100%" stop-color="${MAGENTA}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" filter="url(#grain)"/>
  <rect width="1200" height="630" fill="url(#bloom)"/>
  <rect x="0" y="0" width="1200" height="8" fill="${EMBER}"/>
  <g transform="translate(985,170)" fill="none" stroke="${OBSIDIAN}" stroke-opacity="0.15">
    <circle r="150" stroke-width="2"/>
    <circle r="95" stroke-width="2"/>
  </g>
  <g transform="translate(985,170)">
    <circle r="26" fill="${EMBER}"/>
    <circle r="9" fill="${SNOW}"/>
    <rect x="-16" y="-16" width="32" height="32" rx="7" fill="none" stroke="${OBSIDIAN}" stroke-opacity="0.4" stroke-width="1.5"/>
  </g>
  <rect x="80" y="80" width="46" height="46" fill="${EMBER}"/>
  <text x="80" y="415" font-family="${FONT}" font-size="92" font-weight="700" fill="${OBSIDIAN}" letter-spacing="-2">Hameed Bello</text>
  <text x="80" y="482" font-family="${FONT}" font-size="32" font-weight="500" fill="${FOG}">Product Manager &amp; Designer — Hannover, Germany</text>
  <rect x="80" y="520" width="620" height="8" fill="${MAGENTA}"/>
</svg>`;
}

/* ------------------------------------------------------------------ */
/* Rasterization                                                        */
/* ------------------------------------------------------------------ */

async function rasterize(svg, file, width, height) {
  mkdirSync(path.dirname(file), { recursive: true });
  await sharp(Buffer.from(svg))
    .resize(width, height)
    .png({ compressionLevel: 9, palette: true })
    .toFile(file);
  const kb = statSync(file).size / 1024;
  console.log(`  ${path.relative(ROOT, file).replaceAll("\\", "/")} (${width}x${height}, ${kb.toFixed(0)} KB)`);
}

/* Use Hameed's real photo when available — sharpened for crispness. */
async function processPhoto(dest, maxWidth, maxHeight) {
  if (!existsSync(PHOTO)) return false;
  mkdirSync(path.dirname(dest), { recursive: true });
  await sharp(PHOTO)
    .resize(maxWidth, maxHeight, { fit: "inside", withoutEnlargement: true })
    .sharpen({ sigma: 1.1 })
    .webp({ quality: 94 })
    .toFile(dest);
  const kb = statSync(dest).size / 1024;
  console.log(`  ${path.relative(ROOT, dest).replaceAll("\\", "/")} (photo ${maxWidth}x${maxHeight}, ${kb.toFixed(0)} KB)`);
  return true;
}

async function main() {
  console.log("Portraits (hero + editorial)...");
  const heroDone = await processPhoto(
    path.join(PUBLIC, "images", "hero", "portrait-1.webp"),
    1122,
    1402,
  );
  if (!heroDone) {
    await rasterize(portraitSvg(0), path.join(PUBLIC, "images", "hero", "portrait-1.png"), 1800, 2400);
  }
  const aboutHeroDone = await processPhoto(
    path.join(PUBLIC, "images", "about", "pics-1.webp"),
    900,
    1125,
  );
  if (!aboutHeroDone) {
    await rasterize(portraitSvg(1), path.join(PUBLIC, "images", "about", "pics-1.png"), 1200, 1500);
  }
  for (let i = 2; i <= 4; i++) {
    await rasterize(portraitSvg(i), path.join(PUBLIC, "images", "about", `pics-${i}.png`), 1200, 1500);
  }

  console.log("Case study covers...");
  for (const c of covers) {
    await rasterize(coverSvg(c), path.join(PUBLIC, "images", "covers", `${c.slug}.png`), 1600, 1000);
  }

  console.log("Service illustrations...");
  const services = [
    ["01-product-development", "product"],
    ["02-ux-expertise", "ux"],
    ["03-communication", "comm"],
    ["04-data-driven", "data"],
  ];
  for (const [name, kind] of services) {
    await rasterize(serviceSvg(kind), path.join(PUBLIC, "images", "services", `${name}.png`), 1000, 1000);
  }

  console.log("How-I-work icons...");
  const icons = [
    ["strategy", "strategy"],
    ["design", "design"],
    ["data", "data"],
  ];
  for (const [name, kind] of icons) {
    await rasterize(iconSvg(kind), path.join(PUBLIC, "images", "icons", `${name}.png`), 320, 320);
  }

  console.log("Side project thumbnails...");
  for (const slug of ["zakahnisab", "sortinghero", "kindervest", "shiftplan"]) {
    await rasterize(projectSvg(slug), path.join(PUBLIC, "images", "projects", `${slug}.png`), 640, 400);
  }

  console.log("OG image...");
  await rasterize(ogSvg(), path.join(PUBLIC, "images", "og.png"), 1200, 630);

  console.log("Favicon...");
  writeFileSync(
    path.join(ROOT, "app", "icon.svg"),
    `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="${OBSIDIAN}"/>
  <rect x="6" y="6" width="52" height="52" rx="10" fill="none" stroke="${SNOW}" stroke-opacity="0.15"/>
  <circle cx="48" cy="16" r="7" fill="${EMBER}"/>
  <text x="32" y="42" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="700" fill="${SNOW}">HB</text>
</svg>`,
    "utf8",
  );
  console.log("  app/icon.svg");

  console.log("All images generated.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
