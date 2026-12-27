import sharp from "sharp";
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { workArtSvg } from "./work-art.mjs";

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

function coverSvg({ slug, index, title, sub, accent, labels = true }) {
  const fs = title.length > 20 ? 44 : title.length > 14 ? 54 : 64;
  const footer = labels
    ? `<rect x="80" y="728" width="250" height="120" rx="60" fill="${SNOW}" stroke="${CLOUD}" stroke-width="1.5"/>
  <rect x="104" y="752" width="130" height="24" rx="12" fill="${MIST}"/>
  <rect x="104" y="794" width="96" height="24" rx="12" fill="${EMBER}"/>
  <text x="80" y="896" font-family="${FONT}" font-size="${fs}" font-weight="700" fill="${OBSIDIAN}" letter-spacing="-1">${esc(title)}</text>
  <text x="80" y="962" font-family="${FONT}" font-size="24" font-weight="500" fill="${FOG}" letter-spacing="0">${esc(sub)}</text>`
    : "";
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
  ${footer}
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
/* Hero feed artwork (640x640)                                          */
/* ------------------------------------------------------------------ */

const feeds = [
  { n: "01", slug: "zakahnisab", initials: "ZN", accent: "#00abfa", bg: "#04243d", bg2: "#0a557f" },
  { n: "02", slug: "nis", initials: "NI", accent: "#0c64df", bg: "#061a38", bg2: "#0b3a78" },
  { n: "03", slug: "amazon", initials: "AM", accent: "#ff9900", bg: "#1b130d", bg2: "#3f2509" },
  { n: "04", slug: "piggyvest", initials: "PV", accent: "#19a53c", bg: "#062514", bg2: "#0f5229" },
  { n: "05", slug: "n26-vault", initials: "N2", accent: "#d51c1c", bg: "#26070a", bg2: "#61121a" },
  { n: "06", slug: "vr-bank", initials: "VR", accent: "#0eb6a2", bg: "#042b29", bg2: "#0c6259" },
  { n: "07", slug: "carre-mobility", initials: "CM", accent: "#d10ba3", bg: "#30062a", bg2: "#700d5a" },
  { n: "08", slug: "renteasy", initials: "RE", accent: "#faaf00", bg: "#332405", bg2: "#6b4c06" },
  { n: "09", slug: "kindervest", initials: "KV", accent: "#0eb6a2", bg: "#063634", bg2: "#0d6e68" },
  { n: "10", slug: "just-eat", initials: "JE", accent: "#f24e1e", bg: "#371008", bg2: "#7c2510" },
  { n: "11", slug: "wise", initials: "WI", accent: "#9fe870", bg: "#0f2004", bg2: "#26500a" },
  { n: "12", slug: "whatsapp", initials: "WA", accent: "#25d366", bg: "#062a1b", bg2: "#0f5434" },
];

function feedHeader(n, sector, title, sub, size = 38) {
  return `
    <text x="44" y="58" font-family="${FONT}" font-size="11" font-weight="700" letter-spacing="2.2" fill="#ffffff" fill-opacity="0.68">${n} · ${sector}</text>
    <text x="42" y="${72 + size}" font-family="${FONT}" font-size="${size}" font-weight="800" letter-spacing="-1.2" fill="#ffffff">${esc(title)}</text>
    <text x="44" y="${72 + size + 28}" font-family="${FONT}" font-size="14" font-weight="500" fill="#ffffff" fill-opacity="0.68">${esc(sub)}</text>`;
}

function barcode(x, y, w, h, fg = "#0f172a") {
  const units = [2, 1, 1, 3, 1, 2, 1, 4, 1, 2, 3, 1, 1, 2, 4, 1, 2, 1, 3, 1, 1, 2, 1];
  const total = units.reduce((a, b) => a + b, 0);
  const unit = w / total;
  let px = x;
  let bars = "";
  units.forEach((u, i) => {
    if (i % 2 === 0) {
      bars += `<rect x="${px.toFixed(2)}" y="${y}" width="${(u * unit).toFixed(2)}" height="${h}" fill="${fg}"/>`;
    }
    px += u * unit;
  });
  return bars;
}

function phone(x, y, rot, inner, screen = "#ffffff", dark = false) {
  const ink = dark ? "#f8fafc" : "#0f172a";
  return `<g transform="translate(${x},${y}) rotate(${rot} 150 278)">
    <ellipse cx="150" cy="548" rx="104" ry="16" fill="#000000" opacity="0.35" filter="url(#blur16)"/>
    <rect width="300" height="556" rx="46" fill="#0b1220"/>
    <rect x="8" y="8" width="284" height="540" rx="39" fill="${screen}"/>
    <rect x="108" y="19" width="84" height="20" rx="10" fill="#0b1220"/>
    <text x="34" y="43" font-family="${FONT}" font-size="11" font-weight="700" fill="${ink}">9:41</text>
    <g transform="translate(232,37)" fill="${ink}">
      <rect x="0" y="-8" width="4" height="10" rx="1.5" opacity="0.45"/>
      <rect x="7" y="-11" width="4" height="13" rx="1.5" opacity="0.65"/>
      <rect x="14" y="-14" width="4" height="16" rx="1.5"/>
      <rect x="24" y="-11" width="15" height="11" rx="3" fill="none" stroke="${ink}" stroke-width="1.6" opacity="0.55"/>
      <rect x="26" y="-9" width="10" height="7" rx="1.5"/>
    </g>
    <g transform="translate(20,58)">${inner}</g>
  </g>`;
}

function sparkle(cx, cy, s, fill, rot = 0) {
  return `<g transform="translate(${cx},${cy}) rotate(${rot})"><path d="M0 ${-s} Q ${s * 0.2} ${-s * 0.2} ${s} 0 Q ${s * 0.2} ${s * 0.2} 0 ${s} Q ${-s * 0.2} ${s * 0.2} ${-s} 0 Q ${-s * 0.2} ${-s * 0.2} 0 ${-s} Z" fill="${fill}"/></g>`;
}

function feed01() {
  const inner = `
    <circle cx="16" cy="14" r="11" fill="#00abfa"/>
    <path d="M11 14 l4 4 l7 -8" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="34" y="19" font-family="${FONT}" font-size="14" font-weight="800" fill="#0f172a">ZakahNisab</text>
    <circle cx="242" cy="14" r="11" fill="#eef5fb"/>
    <circle cx="238" cy="14" r="1.7" fill="#64748b"/><circle cx="242" cy="14" r="1.7" fill="#64748b"/><circle cx="246" cy="14" r="1.7" fill="#64748b"/>
    <text x="12" y="58" font-family="${FONT}" font-size="10" font-weight="500" fill="#94a3b8">Total assets</text>
    <text x="10" y="91" font-family="${FONT}" font-size="28" font-weight="800" letter-spacing="-1.2" fill="#0f172a">&#8358; 1,250,000</text>
    <rect x="10" y="106" width="104" height="23" rx="11.5" fill="#e8f7fe"/>
    <text x="22" y="121" font-family="${FONT}" font-size="9.5" font-weight="700" fill="#0284c7">Above nisab</text>
    <g transform="translate(130,238)">
      <circle r="64" fill="none" stroke="#e6eef5" stroke-width="14"/>
      <circle r="64" fill="none" stroke="#00abfa" stroke-width="14" stroke-linecap="round" stroke-dasharray="290 402" transform="rotate(-90)"/>
      <text y="-1" text-anchor="middle" font-family="${FONT}" font-size="26" font-weight="800" fill="#0f172a">72%</text>
      <text y="20" text-anchor="middle" font-family="${FONT}" font-size="10" font-weight="500" fill="#64748b">of nisab</text>
    </g>
    <rect x="0" y="336" width="260" height="68" rx="18" fill="#f1f7fb"/>
    <circle cx="22" cy="360" r="5" fill="#f59e0b"/>
    <text x="36" y="364" font-family="${FONT}" font-size="11" font-weight="600" fill="#334155">Gold</text>
    <text x="242" y="364" text-anchor="end" font-family="${FONT}" font-size="11" font-weight="700" fill="#0f172a">&#8358; 840,000</text>
    <circle cx="22" cy="386" r="5" fill="#00abfa"/>
    <text x="36" y="390" font-family="${FONT}" font-size="11" font-weight="600" fill="#334155">Savings</text>
    <text x="242" y="390" text-anchor="end" font-family="${FONT}" font-size="11" font-weight="700" fill="#0f172a">&#8358; 410,000</text>
    <rect x="0" y="418" width="260" height="42" rx="14" fill="#00abfa"/>
    <text x="130" y="444" text-anchor="middle" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#ffffff">Review calculation</text>
    <rect x="90" y="458" width="80" height="5" rx="2.5" fill="#0f172a" opacity="0.16"/>`;
  return `
    <circle cx="500" cy="140" r="210" fill="none" stroke="#ffffff" stroke-opacity="0.09" stroke-width="1.5"/>
    <circle cx="500" cy="140" r="140" fill="none" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1.5"/>
    ${feedHeader("01", "FINTECH", "ZakahNisab", "AI-enabled financial guidance")}
    <g transform="translate(42,394)">
      <rect width="216" height="148" rx="24" fill="#ffffff" fill-opacity="0.1" stroke="#ffffff" stroke-opacity="0.22"/>
      <text x="20" y="32" font-family="${FONT}" font-size="9.5" font-weight="700" letter-spacing="1.8" fill="#bae6fd">CALCULATED</text>
      <text x="20" y="78" font-family="${FONT}" font-size="35" font-weight="800" letter-spacing="-1.4" fill="#ffffff">&#8358;1.25m</text>
      <text x="20" y="101" font-family="${FONT}" font-size="12" font-weight="500" fill="#ffffff" fill-opacity="0.68">Zakah estimate</text>
      <rect x="20" y="118" width="174" height="6" rx="3" fill="#ffffff" fill-opacity="0.18"/>
      <rect x="20" y="118" width="124" height="6" rx="3" fill="#00abfa"/>
    </g>
    <g transform="translate(42,230)">
      <rect width="46" height="46" rx="14" fill="#ffffff" fill-opacity="0.1"/>
      <path d="M23 11 l3.4 8.6 l8.6 3.4 l-8.6 3.4 l-3.4 8.6 l-3.4 -8.6 l-8.6 -3.4 l8.6 -3.4 Z" fill="#bae6fd"/>
    </g>
    ${phone(306, 52, 5, inner)}`;
}

function feed02() {
  const rows = [
    ["Document type", 242],
    ["Completeness", 270],
    ["Consistency", 298],
  ]
    .map(
      ([label, y]) => `
    <circle cx="33" cy="${y}" r="8.5" fill="#dcfce7"/>
    <path d="M29 ${y} l3 3 l5.5 -6" fill="none" stroke="#16a34a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="50" y="${y + 4}" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#334155">${label}</text>
    <text x="308" y="${y + 4}" text-anchor="end" font-family="${FONT}" font-size="8.5" font-weight="800" letter-spacing="0.8" fill="#16a34a">PASS</text>
    <line x1="24" y1="${y + 14}" x2="308" y2="${y + 14}" stroke="#0f172a" stroke-opacity="0.07"/>`,
    )
    .join("");
  return `
    <circle cx="540" cy="480" r="190" fill="none" stroke="#ffffff" stroke-opacity="0.08" stroke-width="1.5"/>
    ${feedHeader("02", "GOVTECH", "NIS Verification", "AI-assisted document review", 34)}
    <g stroke="#38bdf8" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.85">
      <path d="M104 182 v-34 h34"/>
      <path d="M536 182 v-34 h-34"/>
      <path d="M104 574 v34 h34"/>
      <path d="M536 574 v34 h-34"/>
    </g>
    <ellipse cx="326" cy="590" rx="176" ry="16" fill="#000000" opacity="0.32" filter="url(#blur16)"/>
    <g transform="translate(154,176) rotate(-4 166 205)">
      <rect width="332" height="410" rx="20" fill="#ffffff"/>
      <path d="M0 20 a20 20 0 0 1 20 -20 h292 a20 20 0 0 1 20 20 v44 h-332 z" fill="#0c64df"/>
      <circle cx="46" cy="22" r="15" fill="none" stroke="#ffffff" stroke-opacity="0.75" stroke-width="1.6"/>
      <path d="M46 12 l2.6 6.6 l6.6 2.6 l-6.6 2.6 l-2.6 6.6 l-2.6 -6.6 l-6.6 -2.6 l6.6 -2.6 Z" fill="#ffffff" fill-opacity="0.85"/>
      <text x="72" y="20" font-family="${FONT}" font-size="10.5" font-weight="700" letter-spacing="0.4" fill="#ffffff">NIGERIA IMMIGRATION SERVICE</text>
      <text x="72" y="36" font-family="${FONT}" font-size="8" font-weight="500" letter-spacing="1.4" fill="#ffffff" fill-opacity="0.65">PASSPORT APPLICATION · VERIFICATION</text>
      <rect x="24" y="84" width="86" height="108" rx="9" fill="#e2e8f0"/>
      <circle cx="67" cy="121" r="19" fill="#cbd5e1"/>
      <path d="M38 188 q29 -42 58 0 z" fill="#cbd5e1"/>
      <rect x="128" y="90" width="164" height="9" rx="4.5" fill="#e2e8f0"/>
      <rect x="128" y="110" width="136" height="9" rx="4.5" fill="#e2e8f0"/>
      <rect x="128" y="130" width="156" height="9" rx="4.5" fill="#e2e8f0"/>
      <rect x="128" y="150" width="112" height="9" rx="4.5" fill="#e2e8f0"/>
      <rect x="128" y="170" width="144" height="9" rx="4.5" fill="#e2e8f0"/>
      <text x="24" y="224" font-family="${FONT}" font-size="8" font-weight="700" letter-spacing="1.6" fill="#64748b">AUTOMATED CHECKS</text>
      ${rows}
      <rect x="24" y="334" width="284" height="40" rx="12" fill="#eff6ff"/>
      <text x="38" y="359" font-family="${FONT}" font-size="11" font-weight="600" fill="#0c64df">Recommendation</text>
      <text x="294" y="359" text-anchor="end" font-family="${FONT}" font-size="11" font-weight="800" letter-spacing="0.7" fill="#16a34a">APPROVE</text>
    </g>
    <g transform="translate(30,556) rotate(-2 102 28)">
      <ellipse cx="102" cy="58" rx="90" ry="10" fill="#000000" opacity="0.28" filter="url(#blur16)"/>
      <rect width="204" height="56" rx="18" fill="#ffffff"/>
      <circle cx="30" cy="28" r="12" fill="#dcfce7"/>
      <path d="M24 28 l4 4 l8 -9" fill="none" stroke="#16a34a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="50" y="25" font-family="${FONT}" font-size="13.5" font-weight="800" fill="#0f172a">Verified in 8s</text>
      <text x="50" y="41" font-family="${FONT}" font-size="9.5" font-weight="500" fill="#64748b">vs. 15&#8211;20 min manually</text>
    </g>`;
}

function feed03() {
  const inner = `
    <path d="M12 32 a18 18 0 0 1 18 -18 h190 a18 18 0 0 1 18 18 v26 h-226 z" fill="#ff9900"/>
    <text x="26" y="38" font-family="${FONT}" font-size="10" font-weight="800" letter-spacing="1" fill="#16120c">AMAZON · PICK</text>
    <text x="26" y="78" font-family="${FONT}" font-size="10" font-weight="600" fill="#64748b">Aisle B4 · Bin 12</text>
    <text x="26" y="104" font-family="${FONT}" font-size="16" font-weight="800" letter-spacing="-0.3" fill="#0f172a">Scan to confirm</text>
    <rect x="26" y="118" width="198" height="84" rx="10" fill="#ffffff" stroke="#e2e8f0"/>
    ${barcode(40, 132, 170, 46)}
    <text x="125" y="193" text-anchor="middle" font-family="${FONT}" font-size="7.5" font-weight="600" letter-spacing="1.6" fill="#94a3b8">0 42891 77320 4</text>
    <rect x="26" y="155" width="198" height="3" rx="1.5" fill="#ff9900"/>
    <rect x="26" y="218" width="94" height="24" rx="12" fill="#dcfce7"/>
    <circle cx="40" cy="230" r="6" fill="#16a34a"/>
    <text x="52" y="234" font-family="${FONT}" font-size="9.5" font-weight="700" fill="#15803d">Match found</text>
    <text x="224" y="234" text-anchor="end" font-family="${FONT}" font-size="9.5" font-weight="600" fill="#64748b">2 / 3 items</text>
    <rect x="26" y="254" width="198" height="40" rx="12" fill="#16a34a"/>
    <text x="125" y="279" text-anchor="middle" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#ffffff">Item confirmed</text>`;
  return `
    ${feedHeader("03", "LOGISTICS", "Shopfloor", "Handheld scanner UX audit", 36)}
    <g transform="translate(322,110) rotate(4 125 220)">
      <ellipse cx="125" cy="442" rx="94" ry="16" fill="#000000" opacity="0.38" filter="url(#blur16)"/>
      <rect width="250" height="440" rx="34" fill="#101722" stroke="#2b3748" stroke-width="2"/>
      <rect x="12" y="14" width="226" height="296" rx="18" fill="#f8fafc"/>
      <g transform="translate(12,14)">${inner}</g>
      <circle cx="74" cy="352" r="27" fill="#1f2937" stroke="#374151" stroke-width="2"/>
      <path d="M65 358 v-12 h18 v12 M69 358 v-8 M79 358 v-8" stroke="#94a3b8" stroke-width="2" fill="none" stroke-linecap="round"/>
      <circle cx="178" cy="352" r="27" fill="#ff9900"/>
      <path d="M167 352 l8 8 l14 -16" fill="none" stroke="#16120c" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="45" y="398" width="58" height="18" rx="9" fill="#1f2937"/>
      <rect x="147" y="398" width="58" height="18" rx="9" fill="#1f2937"/>
      <text x="125" y="429" text-anchor="middle" font-family="${FONT}" font-size="8.5" font-weight="700" letter-spacing="2.4" fill="#94a3b8">SCANNER</text>
    </g>
    <g transform="translate(32,382) rotate(-2 118 74)">
      <ellipse cx="118" cy="152" rx="100" ry="12" fill="#000000" opacity="0.32" filter="url(#blur16)"/>
      <rect width="236" height="152" rx="24" fill="#ffffff"/>
      <rect x="18" y="18" width="66" height="24" rx="12" fill="#ffedd5"/>
      <text x="51" y="34" text-anchor="middle" font-family="${FONT}" font-size="9" font-weight="800" letter-spacing="0.7" fill="#c2410c">IMPACT</text>
      <text x="18" y="92" font-family="${FONT}" font-size="50" font-weight="800" letter-spacing="-2.4" fill="#0f172a">60%</text>
      <text x="18" y="116" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#334155">fewer operational errors</text>
      <text x="18" y="135" font-family="${FONT}" font-size="10.5" font-weight="500" fill="#64748b">from 2 targeted interface changes</text>
    </g>`;
}

function feed04() {
  const inner = `
    <circle cx="16" cy="15" r="11" fill="#19a53c"/>
    <text x="16" y="19" text-anchor="middle" font-family="${FONT}" font-size="10.5" font-weight="800" fill="#ffffff">P</text>
    <text x="34" y="20" font-family="${FONT}" font-size="15" font-weight="800" fill="#0f172a">PiggyVest</text>
    <circle cx="240" cy="15" r="11" fill="#eefaf1"/>
    <path d="M236 12 v7 M240 10 v10 M244 13 v5" stroke="#19a53c" stroke-width="1.8" stroke-linecap="round"/>
    <text x="8" y="62" font-family="${FONT}" font-size="10" font-weight="500" fill="#64748b">Total savings</text>
    <text x="7" y="95" font-family="${FONT}" font-size="28" font-weight="800" letter-spacing="-1.3" fill="#0f172a">&#8358; 250,000</text>
    <rect x="7" y="108" width="124" height="23" rx="11.5" fill="#e8f8ed"/>
    <text x="19" y="123" font-family="${FONT}" font-size="9.5" font-weight="700" fill="#15803d">+12% this month</text>
    <rect x="0" y="148" width="260" height="116" rx="18" fill="#eefaf1"/>
    <text x="16" y="175" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#14532d">Rent goal</text>
    <text x="244" y="175" text-anchor="end" font-family="${FONT}" font-size="12.5" font-weight="800" fill="#15803d">68%</text>
    <rect x="16" y="191" width="228" height="10" rx="5" fill="#d1fae5"/>
    <rect x="16" y="191" width="155" height="10" rx="5" fill="#19a53c"/>
    <text x="16" y="229" font-family="${FONT}" font-size="10" font-weight="500" fill="#4b7a5c">&#8358; 170,000 of &#8358; 250,000</text>
    <rect x="0" y="280" width="124" height="90" rx="16" fill="#f8fafc"/>
    <text x="14" y="312" font-family="${FONT}" font-size="10.5" font-weight="600" fill="#64748b">Emergency</text>
    <text x="14" y="342" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="-0.5" fill="#0f172a">&#8358; 80k</text>
    <rect x="136" y="280" width="124" height="90" rx="16" fill="#f8fafc"/>
    <text x="150" y="312" font-family="${FONT}" font-size="10.5" font-weight="600" fill="#64748b">Investment</text>
    <text x="150" y="342" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="-0.5" fill="#0f172a">&#8358; 45k</text>
    <circle cx="44" cy="426" r="11" fill="#19a53c"/>
    <circle cx="88" cy="426" r="11" fill="#dcfce7"/>
    <circle cx="132" cy="426" r="11" fill="#dcfce7"/>
    <circle cx="176" cy="426" r="11" fill="#dcfce7"/>
    <rect x="90" y="458" width="80" height="5" rx="2.5" fill="#0f172a" opacity="0.16"/>`;
  const nodes = [24, 82, 143, 202]
    .map(
      (x, i) =>
        `<circle cx="${x}" cy="122" r="${i === 3 ? 7 : 5}" fill="${i === 3 ? "#86efac" : "#ffffff"}"/>`,
    )
    .join("");
  return `
    <circle cx="520" cy="160" r="190" fill="none" stroke="#ffffff" stroke-opacity="0.09" stroke-width="1.5"/>
    ${feedHeader("04", "FINTECH", "PiggyVest", "Customer journey map")}
    <g transform="translate(36,390)">
      <rect width="226" height="150" rx="24" fill="#ffffff" fill-opacity="0.1" stroke="#ffffff" stroke-opacity="0.22"/>
      <text x="20" y="32" font-family="${FONT}" font-size="9.5" font-weight="700" letter-spacing="1.8" fill="#86efac">CUSTOMER JOURNEY</text>
      <text x="20" y="68" font-family="${FONT}" font-size="21" font-weight="800" letter-spacing="-0.5" fill="#ffffff">Make saving</text>
      <text x="20" y="92" font-family="${FONT}" font-size="21" font-weight="800" letter-spacing="-0.5" fill="#ffffff">a habit.</text>
      <line x1="24" y1="122" x2="202" y2="122" stroke="#ffffff" stroke-opacity="0.25" stroke-width="2"/>
      ${nodes}
    </g>
    <g transform="translate(42,236) rotate(-6)">
      <circle r="44" fill="#86efac"/>
      <circle r="44" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2"/>
      <text y="15" text-anchor="middle" font-family="${FONT}" font-size="40" font-weight="800" fill="#14532d">&#8358;</text>
    </g>
    ${phone(304, 52, 5, inner)}`;
}

function feed05() {
  return `
    ${feedHeader("05", "FINTECH", "N26 Vault", "Fixed-term savings · feature concept", 36)}
    <g transform="translate(506,174)">
      <circle r="124" fill="#ffffff" fill-opacity="0.05" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1.5"/>
      <circle r="94" fill="none" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1.5"/>
      <circle r="70" fill="#ffffff" fill-opacity="0.07"/>
      <rect x="-25" y="-10" width="50" height="40" rx="9" fill="#d51c1c"/>
      <path d="M-15 -10 v-11 a15 15 0 0 1 30 0 v11" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-opacity="0.9"/>
      <circle cx="0" cy="10" r="5.5" fill="#ffffff"/>
    </g>
    <ellipse cx="280" cy="516" rx="204" ry="20" fill="#000000" opacity="0.32" filter="url(#blur16)"/>
    <g transform="translate(62,236) rotate(-6 220 130)">
      <rect width="440" height="260" rx="28" fill="url(#carddark)"/>
      <rect width="440" height="260" rx="28" fill="none" stroke="#ffffff" stroke-opacity="0.14" stroke-width="1.5"/>
      <circle cx="382" cy="212" r="92" fill="#d51c1c" fill-opacity="0.55"/>
      <circle cx="382" cy="212" r="62" fill="none" stroke="#ffffff" stroke-opacity="0.18" stroke-width="1.5"/>
      <text x="32" y="50" font-family="${FONT}" font-size="15" font-weight="700" letter-spacing="2" fill="#ffffff" fill-opacity="0.75">N26</text>
      <text x="32" y="90" font-family="${FONT}" font-size="28" font-weight="800" letter-spacing="-0.7" fill="#ffffff">Vault</text>
      <rect x="32" y="114" width="46" height="34" rx="8" fill="#f4d58d"/>
      <path d="M32 126 h46 M32 136 h46 M52 114 v34" stroke="#a16207" stroke-width="1.2" stroke-opacity="0.6"/>
      <path d="M94 122 a20 20 0 0 1 0 18 M102 116 a30 30 0 0 1 0 30" fill="none" stroke="#ffffff" stroke-opacity="0.5" stroke-width="2" stroke-linecap="round"/>
      <text x="32" y="206" font-family="${FONT}" font-size="14" font-weight="600" letter-spacing="2.4" fill="#ffffff" fill-opacity="0.72">&#8226;&#8226;&#8226;&#8226; 4021</text>
      <text x="32" y="234" font-family="${FONT}" font-size="10.5" font-weight="600" letter-spacing="1.8" fill="#ffffff" fill-opacity="0.5">HAMEED BELLO</text>
    </g>
    <g transform="translate(292,378) rotate(3 155 86)">
      <ellipse cx="155" cy="178" rx="126" ry="12" fill="#000000" opacity="0.3" filter="url(#blur16)"/>
      <rect width="310" height="172" rx="24" fill="#ffffff"/>
      <text x="22" y="35" font-family="${FONT}" font-size="9.5" font-weight="700" letter-spacing="1.6" fill="#94a3b8">FIXED-TERM SAVINGS</text>
      <text x="22" y="68" font-family="${FONT}" font-size="23" font-weight="800" letter-spacing="-0.5" fill="#0f172a">12 months</text>
      <text x="22" y="91" font-family="${FONT}" font-size="12" font-weight="500" fill="#64748b">Locked away. Earning more.</text>
      <rect x="22" y="110" width="266" height="44" rx="14" fill="#fef2f2"/>
      <circle cx="44" cy="132" r="9" fill="#d51c1c"/>
      <path d="M40 132 l3 3 l5.5 -6" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="62" y="136" font-family="${FONT}" font-size="11.5" font-weight="700" fill="#991b1b">Auto-save &#8364;200 / month</text>
    </g>`;
}

function feed06() {
  const bars = [50, 78, 36, 96, 62, 110, 46]
    .map((h, i) => {
      const x = 8 + i * 35;
      const fill = i === 5 ? "#0eb6a2" : "#ccfbf1";
      return `<rect x="${x}" y="${406 - h}" width="22" height="${h}" rx="8" fill="${fill}"/>`;
    })
    .join("");
  const actions = `
    <circle cx="28" cy="180" r="21" fill="#f0fdfa"/>
    <path d="M28 170 v18 M20 180 l8 8 l8 -8" fill="none" stroke="#0eb6a2" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="28" y="216" text-anchor="middle" font-family="${FONT}" font-size="9" font-weight="600" fill="#64748b">Send</text>
    <circle cx="80" cy="180" r="21" fill="#f0fdfa"/>
    <rect x="72" y="173" width="16" height="13" rx="3" fill="none" stroke="#0f172a" stroke-width="2"/>
    <text x="80" y="216" text-anchor="middle" font-family="${FONT}" font-size="9" font-weight="600" fill="#64748b">Card</text>
    <circle cx="132" cy="180" r="21" fill="#f0fdfa"/>
    <path d="M132 172 l7 12 h-14 z" fill="#f59e0b"/>
    <text x="132" y="216" text-anchor="middle" font-family="${FONT}" font-size="9" font-weight="600" fill="#64748b">Save</text>
    <circle cx="184" cy="180" r="21" fill="#f0fdfa"/>
    <path d="M178 180 h12 M190 180 h0" stroke="#64748b" stroke-width="2.4" stroke-linecap="round"/>
    <text x="184" y="216" text-anchor="middle" font-family="${FONT}" font-size="9" font-weight="600" fill="#64748b">More</text>`;
  const inner = `
    <circle cx="17" cy="15" r="12" fill="#0eb6a2"/>
    <text x="17" y="19" text-anchor="middle" font-family="${FONT}" font-size="9.5" font-weight="800" fill="#ffffff">VR</text>
    <text x="35" y="20" font-family="${FONT}" font-size="14.5" font-weight="800" fill="#0f172a">VR Bank</text>
    <circle cx="240" cy="15" r="11" fill="#e6fbf7"/>
    <circle cx="240" cy="12" r="3.5" fill="#0eb6a2"/>
    <path d="M233.5 20 a7 7 0 0 1 13 0" fill="none" stroke="#0eb6a2" stroke-width="2" stroke-linecap="round"/>
    <text x="8" y="62" font-family="${FONT}" font-size="10" font-weight="500" fill="#64748b">Total balance</text>
    <text x="7" y="95" font-family="${FONT}" font-size="26" font-weight="800" letter-spacing="-1.1" fill="#0f172a">&#8364; 12,480.20</text>
    <rect x="7" y="108" width="110" height="23" rx="11.5" fill="#e6fbf7"/>
    <text x="19" y="123" font-family="${FONT}" font-size="9.5" font-weight="700" fill="#0f766e">+8.2% this month</text>
    ${actions}
    <text x="4" y="270" font-family="${FONT}" font-size="13" font-weight="800" fill="#0f172a">Spending</text>
    <text x="256" y="270" text-anchor="end" font-family="${FONT}" font-size="9.5" font-weight="600" fill="#94a3b8">This week</text>
    ${bars}
    <text x="18" y="428" font-family="${FONT}" font-size="8.5" font-weight="600" fill="#94a3b8">M</text>
    <text x="54" y="428" font-family="${FONT}" font-size="8.5" font-weight="600" fill="#94a3b8">T</text>
    <text x="88" y="428" font-family="${FONT}" font-size="8.5" font-weight="600" fill="#94a3b8">W</text>
    <text x="123" y="428" font-family="${FONT}" font-size="8.5" font-weight="600" fill="#94a3b8">T</text>
    <text x="158" y="428" font-family="${FONT}" font-size="8.5" font-weight="600" fill="#94a3b8">F</text>
    <text x="193" y="428" font-family="${FONT}" font-size="8.5" font-weight="600" fill="#94a3b8">S</text>
    <text x="228" y="428" font-family="${FONT}" font-size="8.5" font-weight="600" fill="#94a3b8">S</text>
    <rect x="0" y="448" width="260" height="4" rx="2" fill="#0f172a" opacity="0.08"/>
    <rect x="90" y="458" width="80" height="5" rx="2.5" fill="#0f172a" opacity="0.16"/>`;
  return `
    <circle cx="524" cy="152" r="200" fill="none" stroke="#ffffff" stroke-opacity="0.09" stroke-width="1.5"/>
    ${feedHeader("06", "FINTECH", "VR Bank", "Mobile app transformation")}
    <text x="42" y="388" font-family="${FONT}" font-size="96" font-weight="800" letter-spacing="-5" fill="#ffffff">3x</text>
    <text x="44" y="424" font-family="${FONT}" font-size="18" font-weight="600" fill="#ffffff" fill-opacity="0.86">millennial adoption</text>
    <g transform="translate(36,452)">
      <rect width="206" height="46" rx="23" fill="#ffffff" fill-opacity="0.1" stroke="#ffffff" stroke-opacity="0.22"/>
      <circle cx="26" cy="23" r="7" fill="#5eead4"/>
      <text x="42" y="28" font-family="${FONT}" font-size="12" font-weight="600" fill="#ffffff">Mobile redesign · 2023</text>
    </g>
    ${phone(310, 56, -4, inner)}`;
}

function feed07() {
  return `
    <defs>
      <clipPath id="mapclip"><rect x="44" y="160" width="552" height="412" rx="32"/></clipPath>
    </defs>
    ${feedHeader("07", "MOBILITY", "Carré Mobility", "App redesign · 200% signups", 35)}
    <ellipse cx="320" cy="584" rx="236" ry="18" fill="#000000" opacity="0.3" filter="url(#blur16)"/>
    <g>
      <rect x="44" y="160" width="552" height="412" rx="32" fill="#f6edf4"/>
      <g clip-path="url(#mapclip)">
        <rect x="44" y="160" width="552" height="412" fill="#f5eaf3"/>
        <rect x="58" y="176" width="106" height="72" rx="12" fill="#ecdbe9"/>
        <rect x="192" y="176" width="136" height="72" rx="12" fill="#e6d2e4"/>
        <rect x="360" y="176" width="108" height="72" rx="12" fill="#ecdbe9"/>
        <rect x="502" y="176" width="80" height="72" rx="12" fill="#e6d2e4"/>
        <rect x="58" y="278" width="106" height="92" rx="12" fill="#e6d2e4"/>
        <rect x="192" y="278" width="136" height="92" rx="12" fill="#ecdbe9"/>
        <rect x="360" y="278" width="108" height="92" rx="12" fill="#e6d2e4"/>
        <rect x="502" y="278" width="80" height="92" rx="12" fill="#ecdbe9"/>
        <rect x="58" y="400" width="106" height="140" rx="12" fill="#ecdbe9"/>
        <rect x="192" y="400" width="136" height="140" rx="12" fill="#e6d2e4"/>
        <rect x="360" y="400" width="108" height="140" rx="12" fill="#ecdbe9"/>
        <rect x="502" y="400" width="80" height="140" rx="12" fill="#e6d2e4"/>
        <path d="M44 266 H596 M44 388 H596 M44 560 H596 M180 160 V572 M342 160 V572 M486 160 V572" stroke="#fbf6fa" stroke-width="18"/>
        <path d="M120 368 C 176 368 188 300 260 300 S 350 362 410 330 S 448 290 472 268" fill="none" stroke="#ffffff" stroke-width="15" stroke-linecap="round"/>
        <path d="M120 368 C 176 368 188 300 260 300 S 350 362 410 330 S 448 290 472 268" fill="none" stroke="#d10ba3" stroke-width="8" stroke-linecap="round"/>
        <circle cx="120" cy="368" r="12" fill="#1e1024" stroke="#ffffff" stroke-width="4"/>
        <g transform="translate(300,318) rotate(-9)">
          <rect x="-22" y="-10" width="44" height="20" rx="8" fill="#1e1024"/>
          <rect x="-10" y="-19" width="22" height="13" rx="6" fill="#1e1024"/>
          <rect x="-6" y="-16" width="14" height="7" rx="2.5" fill="#f3d9ed"/>
          <circle cx="-12" cy="10" r="5.5" fill="#ffffff" stroke="#1e1024" stroke-width="2.4"/>
          <circle cx="12" cy="10" r="5.5" fill="#ffffff" stroke="#1e1024" stroke-width="2.4"/>
        </g>
        <path d="M460 276 L472 300 L484 276 Z" fill="#d10ba3" stroke="#ffffff" stroke-width="3"/>
        <circle cx="472" cy="268" r="17" fill="#d10ba3" stroke="#ffffff" stroke-width="4"/>
        <circle cx="472" cy="268" r="5" fill="#ffffff"/>
      </g>
      <g transform="translate(64,176)">
        <rect width="154" height="34" rx="17" fill="#ffffff"/>
        <circle cx="19" cy="17" r="6" fill="#d10ba3"/>
        <text x="32" y="22" font-family="${FONT}" font-size="11.5" font-weight="700" fill="#1e1024">Hannover · 4 min</text>
      </g>
      <g transform="translate(430,176)">
        <rect width="150" height="34" rx="17" fill="#ffffff"/>
        <circle cx="19" cy="17" r="6" fill="#f59e0b"/>
        <text x="32" y="22" font-family="${FONT}" font-size="11.5" font-weight="700" fill="#1e1024">3 cars nearby</text>
      </g>
      <g transform="translate(100,436)">
        <rect width="440" height="120" rx="26" fill="#ffffff"/>
        <circle cx="56" cy="60" r="25" fill="#d10ba3"/>
        <text x="56" y="69" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="800" fill="#ffffff">C</text>
        <text x="96" y="52" font-family="${FONT}" font-size="21" font-weight="800" letter-spacing="-0.4" fill="#1e1024">Carré</text>
        <text x="96" y="76" font-family="${FONT}" font-size="12" font-weight="500" fill="#64748b">Shared ride · 4 min away</text>
        <rect x="304" y="38" width="116" height="44" rx="22" fill="#1e1024"/>
        <text x="362" y="65" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="700" fill="#ffffff">Find a car</text>
      </g>
    </g>`;
}

function feed08() {
  const checks = [
    ["Search verified listings", 66],
    ["Book a tour in-app", 98],
    ["Move in with confidence", 130],
  ]
    .map(
      ([label, y]) => `
    <circle cx="29" cy="${y - 4}" r="8" fill="#faaf00"/>
    <path d="M25 ${y - 4} l3 3 l5.5 -6" fill="none" stroke="#231a04" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="46" y="${y}" font-family="${FONT}" font-size="12" font-weight="600" fill="#ffffff">${label}</text>`,
    )
    .join("");
  return `
    <circle cx="548" cy="108" r="170" fill="none" stroke="#ffffff" stroke-opacity="0.09" stroke-width="1.5"/>
    ${feedHeader("08", "PROPTECH", "RentEasy", "Smart rental platform · PRD")}
    <ellipse cx="174" cy="592" rx="150" ry="16" fill="#000000" opacity="0.32" filter="url(#blur16)"/>
    <g transform="translate(40,166)">
      <rect width="268" height="418" rx="26" fill="#ffffff"/>
      <rect x="14" y="14" width="240" height="172" rx="18" fill="#fff5dd"/>
      <circle cx="208" cy="48" r="17" fill="#ffd166"/>
      <path d="M74 174 h172" stroke="#fde68a" stroke-width="5" stroke-linecap="round"/>
      <rect x="163" y="76" width="13" height="24" rx="2" fill="#b45309"/>
      <path d="M76 126 L134 68 L192 126 Z" fill="#faaf00"/>
      <path d="M76 126 L134 68 L192 126 Z" fill="none" stroke="#d99a00" stroke-width="3" stroke-linejoin="round"/>
      <rect x="94" y="122" width="80" height="52" rx="4" fill="#ffffff"/>
      <rect x="124" y="140" width="20" height="34" rx="4" fill="#b45309"/>
      <rect x="102" y="132" width="15" height="15" rx="3" fill="#fcd34d"/>
      <rect x="151" y="132" width="15" height="15" rx="3" fill="#fcd34d"/>
      <text x="22" y="224" font-family="${FONT}" font-size="21" font-weight="800" letter-spacing="-0.4" fill="#1f1a0b">2-bed apartment</text>
      <text x="22" y="248" font-family="${FONT}" font-size="11.5" font-weight="500" fill="#78716c">Lekki · Verified landlord</text>
      <text x="20" y="302" font-family="${FONT}" font-size="25" font-weight="800" letter-spacing="-0.8" fill="#1f1a0b">&#8358;1.8m<tspan font-size="12" font-weight="600" fill="#78716c"> / year</tspan></text>
      <rect x="18" y="342" width="232" height="48" rx="15" fill="#faaf00"/>
      <text x="134" y="371" text-anchor="middle" font-family="${FONT}" font-size="13" font-weight="800" fill="#231a04">Book inspection</text>
    </g>
    <g transform="translate(332,184)">
      <rect width="266" height="156" rx="24" fill="#ffffff"/>
      <text x="20" y="36" font-family="${FONT}" font-size="14" font-weight="800" fill="#1f1a0b">Smart filters</text>
      <rect x="20" y="56" width="76" height="28" rx="14" fill="#fef3c7"/>
      <text x="58" y="74" text-anchor="middle" font-family="${FONT}" font-size="10.5" font-weight="700" fill="#92400e">Lagos</text>
      <rect x="104" y="56" width="108" height="28" rx="14" fill="#fef3c7"/>
      <text x="158" y="74" text-anchor="middle" font-family="${FONT}" font-size="10.5" font-weight="700" fill="#92400e">Under &#8358;2m</text>
      <rect x="20" y="94" width="110" height="28" rx="14" fill="#dcfce7"/>
      <text x="75" y="112" text-anchor="middle" font-family="${FONT}" font-size="10.5" font-weight="700" fill="#166534">Verified first</text>
      <rect x="138" y="94" width="88" height="28" rx="14" fill="#fef3c7"/>
      <text x="182" y="112" text-anchor="middle" font-family="${FONT}" font-size="10.5" font-weight="700" fill="#92400e">No agent fee</text>
    </g>
    <g transform="translate(332,356)">
      <rect width="266" height="192" rx="24" fill="#241b06"/>
      <text x="20" y="38" font-family="${FONT}" font-size="15" font-weight="800" fill="#ffffff">Rent made simple</text>
      ${checks}
      <text x="20" y="168" font-family="${FONT}" font-size="10" font-weight="600" letter-spacing="1.2" fill="#a16207">PRD · PROPTECH</text>
    </g>`;
}

function feed09() {
  const inner = `
    <circle cx="17" cy="15" r="12" fill="#ffd166"/>
    <text x="17" y="20" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="800" fill="#7c4a03">K</text>
    <text x="36" y="20" font-family="${FONT}" font-size="15" font-weight="800" fill="#0f172a">KinderVest</text>
    <circle cx="240" cy="15" r="11" fill="#ffe8a3"/>
    <path d="M240 8 l2 4.6 l5 1.4 l-5 1.4 l-2 4.6 l-2 -4.6 l-5 -1.4 l5 -1.4 Z" fill="#b45309"/>
    <text x="8" y="64" font-family="${FONT}" font-size="20" font-weight="800" letter-spacing="-0.5" fill="#0f172a">Hi, Ada!</text>
    <text x="8" y="84" font-family="${FONT}" font-size="10.5" font-weight="500" fill="#64748b">What are we saving for?</text>
    <rect x="0" y="98" width="260" height="132" rx="20" fill="#e6fbf7"/>
    <text x="16" y="128" font-family="${FONT}" font-size="14" font-weight="800" fill="#0f172a">New bike</text>
    <text x="16" y="148" font-family="${FONT}" font-size="10" font-weight="500" fill="#4b7a72">&#8358; 12,500 of &#8358; 20,000</text>
    <rect x="16" y="168" width="228" height="11" rx="5.5" fill="#c9ece7"/>
    <rect x="16" y="168" width="142" height="11" rx="5.5" fill="#0eb6a2"/>
    <circle cx="212" cy="130" r="26" fill="#ffd166"/>
    <circle cx="212" cy="130" r="26" fill="none" stroke="#ffffff" stroke-opacity="0.55" stroke-width="2.5"/>
    <text x="212" y="139" text-anchor="middle" font-family="${FONT}" font-size="24" font-weight="800" fill="#7c4a03">&#8358;</text>
    <rect x="0" y="248" width="80" height="104" rx="18" fill="#ffe8a3"/>
    <circle cx="40" cy="288" r="18" fill="#ffffff"/>
    <text x="40" y="295" text-anchor="middle" font-family="${FONT}" font-size="17" font-weight="800" fill="#b45309">&#8358;</text>
    <text x="40" y="330" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="800" fill="#5c3b02">Save</text>
    <rect x="90" y="248" width="80" height="104" rx="18" fill="#ffd6e4"/>
    <circle cx="130" cy="288" r="18" fill="#ffffff"/>
    <path d="M122 282 h16 v13 h-16 z M126 282 v13" fill="none" stroke="#be185d" stroke-width="2" stroke-linejoin="round"/>
    <text x="130" y="330" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="800" fill="#831843">Learn</text>
    <rect x="180" y="248" width="80" height="104" rx="18" fill="#d7f0ff"/>
    <circle cx="220" cy="288" r="18" fill="#ffffff"/>
    <path d="M220 277 l3.3 7 l7.7 1.1 l-5.5 5.4 l1.3 7.6 l-6.8 -3.6 l-6.8 3.6 l1.3 -7.6 l-5.5 -5.4 l7.7 -1.1 Z" fill="#0284c7"/>
    <text x="220" y="330" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="800" fill="#075985">Earn</text>
    <rect x="42" y="372" width="176" height="34" rx="17" fill="#ffffff"/>
    <circle cx="62" cy="389" r="6" fill="#0eb6a2"/>
    <text x="76" y="393" font-family="${FONT}" font-size="10.5" font-weight="700" fill="#0f172a">3-day saving streak</text>
    <circle cx="44" cy="436" r="7" fill="#0eb6a2"/>
    <circle cx="84" cy="436" r="7" fill="#d1fae5"/>
    <circle cx="124" cy="436" r="7" fill="#d1fae5"/>
    <circle cx="164" cy="436" r="7" fill="#d1fae5"/>
    <rect x="90" y="462" width="80" height="5" rx="2.5" fill="#0f172a" opacity="0.16"/>`;
  return `
    <circle cx="520" cy="150" r="200" fill="none" stroke="#ffffff" stroke-opacity="0.09" stroke-width="1.5"/>
    ${feedHeader("09", "EDTECH", "KinderVest", "Financial literacy for kids · PRD", 35)}
    <g transform="translate(148,332) rotate(-10)">
      <circle r="48" fill="#ffd166"/>
      <circle r="48" fill="none" stroke="#ffffff" stroke-opacity="0.45" stroke-width="2.5"/>
      <circle r="38" fill="none" stroke="#b45309" stroke-opacity="0.25" stroke-width="2"/>
      <text y="16" text-anchor="middle" font-family="${FONT}" font-size="44" font-weight="800" fill="#7c4a03">&#8358;</text>
    </g>
    <g transform="translate(82,274) rotate(-14)">
      <circle r="20" fill="#ff8fab"/>
      <path d="M0 -9 l3 6.2 l6.8 1 l-4.9 4.8 l1.1 6.7 l-6 -3.2 l-6 3.2 l1.1 -6.7 l-4.9 -4.8 l6.8 -1 Z" fill="#ffffff"/>
    </g>
    ${sparkle(82, 216, 10, "#ffe8a3", 12)}
    ${sparkle(230, 286, 8, "#ffffff", 20)}
    <g transform="translate(36,422)">
      <rect width="232" height="136" rx="24" fill="#ffffff" fill-opacity="0.1" stroke="#ffffff" stroke-opacity="0.22"/>
      <text x="20" y="38" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="-0.4" fill="#ffffff">Playful by design.</text>
      <text x="20" y="60" font-family="${FONT}" font-size="11.5" font-weight="500" fill="#ffffff" fill-opacity="0.7">Money habits that stick.</text>
      <rect x="18" y="82" width="62" height="32" rx="16" fill="#ffd166"/>
      <text x="49" y="102" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="800" fill="#5c3b02">Save</text>
      <rect x="86" y="82" width="64" height="32" rx="16" fill="#ff8fab"/>
      <text x="118" y="102" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="800" fill="#5b1233">Learn</text>
      <rect x="156" y="82" width="58" height="32" rx="16" fill="#8bd3ff"/>
      <text x="185" y="102" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="800" fill="#0c4a6e">Earn</text>
    </g>
    ${phone(310, 56, 5, inner)}`;
}

function feed10() {
  const inner = `
    <circle cx="17" cy="15" r="12" fill="#f24e1e"/>
    <text x="17" y="20" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="800" fill="#ffffff">J</text>
    <text x="36" y="20" font-family="${FONT}" font-size="15" font-weight="800" fill="#0f172a">Just Eat</text>
    <circle cx="240" cy="15" r="11" fill="#fff1ea"/>
    <path d="M234 10 h12 l2 12 h-16 z M237 10 v-2 a3 3 0 0 1 6 0 v2" fill="none" stroke="#c2410c" stroke-width="1.8" stroke-linejoin="round"/>
    <rect x="0" y="48" width="260" height="152" rx="20" fill="#fff2ea"/>
    <rect x="14" y="62" width="88" height="22" rx="11" fill="#f24e1e"/>
    <text x="58" y="77" text-anchor="middle" font-family="${FONT}" font-size="8.5" font-weight="800" letter-spacing="0.6" fill="#ffffff">ON ITS WAY</text>
    <text x="14" y="116" font-family="${FONT}" font-size="22" font-weight="800" letter-spacing="-0.6" fill="#0f172a">18 min</text>
    <text x="14" y="138" font-family="${FONT}" font-size="10.5" font-weight="500" fill="#7c2d12">Arriving at your door</text>
    <rect x="14" y="152" width="144" height="32" rx="16" fill="#ffffff"/>
    <circle cx="30" cy="168" r="6" fill="#22c55e"/>
    <text x="42" y="172" font-family="${FONT}" font-size="10.5" font-weight="700" fill="#0f172a">On the move</text>
    <rect x="176" y="64" width="70" height="114" rx="14" fill="#ffffff" fill-opacity="0.65"/>
    <path d="M188 156 C 196 126 214 138 232 99" fill="none" stroke="#f24e1e" stroke-width="4" stroke-linecap="round"/>
    <circle cx="188" cy="156" r="5" fill="#0f172a"/>
    <circle cx="232" cy="99" r="7" fill="#f24e1e" stroke="#ffffff" stroke-width="3"/>
    <text x="4" y="230" font-family="${FONT}" font-size="13" font-weight="800" fill="#0f172a">Your order</text>
    <rect x="0" y="242" width="260" height="52" rx="14" fill="#f8fafc"/>
    <rect x="8" y="250" width="36" height="36" rx="10" fill="#ffe0d1"/>
    <path d="M20 260 l-4 16 h16 l-4 -16 M18 266 h12" fill="none" stroke="#c2410c" stroke-width="2" stroke-linecap="round"/>
    <text x="54" y="264" font-family="${FONT}" font-size="11.5" font-weight="700" fill="#0f172a">Loaded fries</text>
    <text x="54" y="280" font-family="${FONT}" font-size="9.5" font-weight="500" fill="#94a3b8">Large · x1</text>
    <text x="248" y="272" text-anchor="end" font-family="${FONT}" font-size="11.5" font-weight="700" fill="#0f172a">&#8364;6.50</text>
    <rect x="0" y="300" width="260" height="52" rx="14" fill="#f8fafc"/>
    <rect x="8" y="308" width="36" height="36" rx="10" fill="#fff3d6"/>
    <path d="M18 320 q8 -8 16 0 v10 q-8 6 -16 0 z" fill="#f59e0b"/>
    <text x="54" y="322" font-family="${FONT}" font-size="11.5" font-weight="700" fill="#0f172a">Chicken wrap</text>
    <text x="54" y="338" font-family="${FONT}" font-size="9.5" font-weight="500" fill="#94a3b8">Regular · x1</text>
    <text x="248" y="330" text-anchor="end" font-family="${FONT}" font-size="11.5" font-weight="700" fill="#0f172a">&#8364;9.20</text>
    <line x1="0" y1="364" x2="260" y2="364" stroke="#0f172a" stroke-opacity="0.08"/>
    <text x="4" y="386" font-family="${FONT}" font-size="11" font-weight="600" fill="#64748b">Total</text>
    <text x="248" y="386" text-anchor="end" font-family="${FONT}" font-size="13" font-weight="800" fill="#0f172a">&#8364;18.40</text>
    <rect x="0" y="398" width="260" height="44" rx="14" fill="#f24e1e"/>
    <text x="130" y="425" text-anchor="middle" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#ffffff">Track order</text>
    <rect x="90" y="460" width="80" height="5" rx="2.5" fill="#0f172a" opacity="0.16"/>`;
  const rows = [
    ["Checkout &amp; payments", 94],
    ["Live order tracking", 122],
    ["Refunds &amp; support", 150],
  ]
    .map(
      ([label, y]) => `
    <circle cx="28" cy="${y - 4}" r="8" fill="#f24e1e"/>
    <path d="M24 ${y - 4} l3 3 l5.5 -6" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="44" y="${y}" font-family="${FONT}" font-size="12" font-weight="600" fill="#ffffff">${label}</text>`,
    )
    .join("");
  return `
    <circle cx="524" cy="142" r="196" fill="none" stroke="#ffffff" stroke-opacity="0.09" stroke-width="1.5"/>
    ${feedHeader("10", "FOODTECH", "Just Eat", "Takeaway delivery · BRD")}
    <g transform="translate(86,214) rotate(-8)">
      <path d="M0 42 H176 L160 170 H16 Z" fill="#ffffff" fill-opacity="0.08" stroke="#ffffff" stroke-opacity="0.34" stroke-width="3" stroke-linejoin="round"/>
      <path d="M48 42 v-18 a40 40 0 0 1 80 0 v18" fill="none" stroke="#ffffff" stroke-opacity="0.34" stroke-width="3" stroke-linecap="round"/>
      <circle cx="88" cy="106" r="32" fill="#f24e1e" fill-opacity="0.92"/>
      <path d="M78 106 h20 M88 96 v20" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
    </g>
    <g transform="translate(34,406)">
      <rect width="236" height="166" rx="24" fill="#ffffff" fill-opacity="0.1" stroke="#ffffff" stroke-opacity="0.22"/>
      <text x="20" y="34" font-family="${FONT}" font-size="9.5" font-weight="700" letter-spacing="1.8" fill="#fdba74">BRD SCOPE</text>
      <text x="20" y="62" font-family="${FONT}" font-size="17" font-weight="800" letter-spacing="-0.4" fill="#ffffff">Delivery, end to end.</text>
      ${rows}
    </g>
    ${phone(310, 54, 4, inner)}`;
}

function feed11() {
  return `
    <circle cx="520" cy="170" r="205" fill="none" stroke="#ffffff" stroke-opacity="0.09" stroke-width="1.5"/>
    ${feedHeader("11", "FINTECH", "Wise", "Product teardown · global transfers", 42)}
    <g transform="translate(544,92)">
      <circle r="27" fill="#9fe870"/>
      <text y="9" text-anchor="middle" font-family="${FONT}" font-size="28" font-weight="800" fill="#163300">&#8364;</text>
    </g>
    <g transform="translate(590,142)">
      <circle r="18" fill="#ffffff" fill-opacity="0.92"/>
      <text y="6" text-anchor="middle" font-family="${FONT}" font-size="19" font-weight="800" fill="#163300">&#8358;</text>
    </g>
    <circle cx="474" cy="128" r="10" fill="#9fe870" fill-opacity="0.5"/>
    <ellipse cx="318" cy="520" rx="222" ry="18" fill="#000000" opacity="0.34" filter="url(#blur16)"/>
    <g transform="translate(74,196) rotate(-3 244 152)">
      <rect width="488" height="312" rx="30" fill="#ffffff"/>
      <circle cx="34" cy="32" r="8" fill="#163300"/>
      <text x="50" y="37" font-family="${FONT}" font-size="14" font-weight="800" fill="#163300">Wise</text>
      <rect x="394" y="18" width="70" height="26" rx="13" fill="#ecfccb"/>
      <text x="429" y="35" text-anchor="middle" font-family="${FONT}" font-size="10" font-weight="700" fill="#3f6212">Transfer</text>
      <line x1="24" y1="56" x2="464" y2="56" stroke="#0f172a" stroke-opacity="0.08"/>
      <rect x="24" y="74" width="196" height="104" rx="18" fill="#f4f7ef"/>
      <text x="40" y="100" font-family="${FONT}" font-size="10" font-weight="600" fill="#64748b">You send</text>
      <text x="40" y="143" font-family="${FONT}" font-size="30" font-weight="800" letter-spacing="-1" fill="#0f172a">1,000</text>
      <rect x="162" y="112" width="44" height="28" rx="14" fill="#dcfce7"/>
      <text x="184" y="130" text-anchor="middle" font-family="${FONT}" font-size="10" font-weight="800" fill="#166534">EUR</text>
      <rect x="268" y="74" width="196" height="104" rx="18" fill="#f4f7ef"/>
      <text x="284" y="100" font-family="${FONT}" font-size="10" font-weight="600" fill="#64748b">They get</text>
      <text x="284" y="143" font-family="${FONT}" font-size="21" font-weight="800" letter-spacing="-0.8" fill="#0f172a">1,742,500</text>
      <rect x="406" y="112" width="44" height="28" rx="14" fill="#dcfce7"/>
      <text x="428" y="130" text-anchor="middle" font-family="${FONT}" font-size="10" font-weight="800" fill="#166534">NGN</text>
      <circle cx="244" cy="126" r="20" fill="#9fe870"/>
      <path d="M236 126 h16 m-6 -6 l6 6 l-6 6" fill="none" stroke="#163300" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="40" y="208" font-family="${FONT}" font-size="10" font-weight="500" fill="#94a3b8">Fee</text>
      <text x="40" y="227" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#0f172a">&#8364;4.20</text>
      <text x="284" y="208" font-family="${FONT}" font-size="10" font-weight="500" fill="#94a3b8">Arrives</text>
      <text x="284" y="227" font-family="${FONT}" font-size="12.5" font-weight="700" fill="#0f172a">In seconds</text>
      <rect x="24" y="246" width="440" height="46" rx="15" fill="#9fe870"/>
      <text x="244" y="275" text-anchor="middle" font-family="${FONT}" font-size="13" font-weight="800" fill="#163300">Send money</text>
    </g>
    <text x="74" y="560" font-family="${FONT}" font-size="12" font-weight="500" fill="#ffffff" fill-opacity="0.62">Multi-currency wallet · transparent fees · speed</text>`;
}

function feed12() {
  return `
    <circle cx="538" cy="130" r="190" fill="none" stroke="#ffffff" stroke-opacity="0.09" stroke-width="1.5"/>
    <circle cx="86" cy="530" r="140" fill="none" stroke="#ffffff" stroke-opacity="0.07" stroke-width="1.5"/>
    ${feedHeader("12", "MESSAGING", "WhatsApp", "UX teardown · IA, core loop, growth", 34)}
    <ellipse cx="320" cy="578" rx="236" ry="18" fill="#000000" opacity="0.32" filter="url(#blur16)"/>
    <g transform="translate(56,158) rotate(-1 264 212)">
      <rect width="528" height="424" rx="34" fill="#efeae2"/>
      <path d="M0 34 a34 34 0 0 1 34 -34 h460 a34 34 0 0 1 34 34 v54 H0 Z" fill="#075e54"/>
      <circle cx="50" cy="44" r="21" fill="#25d366"/>
      <text x="50" y="49" text-anchor="middle" font-family="${FONT}" font-size="12" font-weight="800" fill="#ffffff">PS</text>
      <text x="84" y="40" font-family="${FONT}" font-size="16" font-weight="800" fill="#ffffff">Product Squad</text>
      <text x="84" y="58" font-family="${FONT}" font-size="10.5" font-weight="500" fill="#ffffff" fill-opacity="0.65">online · 4 members</text>
      <circle cx="454" cy="44" r="16" fill="#ffffff" fill-opacity="0.12"/>
      <rect x="447" y="40" width="11" height="9" rx="2" fill="none" stroke="#ffffff" stroke-width="1.8"/>
      <path d="M458 42 l5 -3 v10 l-5 -3 z" fill="#ffffff"/>
      <circle cx="492" cy="44" r="16" fill="#ffffff" fill-opacity="0.12"/>
      <path d="M486 39 a8 8 0 0 0 0 10 M489 41 a4.5 4.5 0 0 0 0 6" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
      <rect x="218" y="96" width="92" height="22" rx="11" fill="#ffffff" fill-opacity="0.85"/>
      <text x="264" y="111" text-anchor="middle" font-family="${FONT}" font-size="8.5" font-weight="700" letter-spacing="1.2" fill="#667781">TODAY</text>
      <rect x="22" y="128" width="252" height="58" rx="18" fill="#ffffff"/>
      <text x="38" y="153" font-family="${FONT}" font-size="13" font-weight="500" fill="#111b21">Can we simplify onboarding?</text>
      <text x="38" y="174" font-family="${FONT}" font-size="9" font-weight="500" fill="#667781">10:24</text>
      <rect x="238" y="198" width="268" height="68" rx="18" fill="#d9fdd3"/>
      <text x="254" y="222" font-family="${FONT}" font-size="13" font-weight="500" fill="#111b21">Fewer steps.</text>
      <text x="254" y="240" font-family="${FONT}" font-size="13" font-weight="500" fill="#111b21">One clear next action.</text>
      <text x="488" y="256" text-anchor="end" font-family="${FONT}" font-size="9" font-weight="500" fill="#667781">10:25</text>
      <rect x="22" y="278" width="206" height="56" rx="18" fill="#ffffff"/>
      <text x="38" y="303" font-family="${FONT}" font-size="13" font-weight="500" fill="#111b21">Let&#8217;s ship it.</text>
      <text x="38" y="324" font-family="${FONT}" font-size="9" font-weight="500" fill="#667781">10:26</text>
      <rect x="338" y="336" width="168" height="34" rx="17" fill="#d9fdd3"/>
      <text x="354" y="358" font-family="${FONT}" font-size="12.5" font-weight="500" fill="#111b21">Demo ready.</text>
      <text x="490" y="358" text-anchor="end" font-family="${FONT}" font-size="8.5" font-weight="500" fill="#667781">10:27</text>
      <rect x="18" y="374" width="492" height="38" rx="19" fill="#ffffff"/>
      <circle cx="38" cy="393" r="8" fill="none" stroke="#8696a0" stroke-width="1.6"/>
      <circle cx="35" cy="391" r="1.2" fill="#8696a0"/>
      <circle cx="41" cy="391" r="1.2" fill="#8696a0"/>
      <path d="M34 396 q4 3 8 0" fill="none" stroke="#8696a0" stroke-width="1.4" stroke-linecap="round"/>
      <text x="56" y="398" font-family="${FONT}" font-size="12" font-weight="500" fill="#8696a0">Message</text>
      <circle cx="490" cy="393" r="15" fill="#25d366"/>
      <rect x="486" y="386" width="8" height="11" rx="4" fill="#ffffff"/>
      <path d="M483 393 a7 7 0 0 0 14 0 M490 400 v3" fill="none" stroke="#ffffff" stroke-width="1.6" stroke-linecap="round"/>
    </g>
    <g transform="translate(56,594)">
      <rect width="318" height="34" rx="17" fill="#ffffff" fill-opacity="0.94"/>
      <circle cx="19" cy="17" r="5" fill="#25d366"/>
      <text x="32" y="22" font-family="${FONT}" font-size="12" font-weight="700" fill="#064e3b">IA · core loop · growth loops</text>
    </g>`;
}

const feedSceneFns = {
  zakahnisab: feed01,
  nis: feed02,
  amazon: feed03,
  piggyvest: feed04,
  "n26-vault": feed05,
  "vr-bank": feed06,
  "carre-mobility": feed07,
  renteasy: feed08,
  kindervest: feed09,
  "just-eat": feed10,
  wise: feed11,
  whatsapp: feed12,
};

function feedSvg(card) {
  return `${frame(640, 640)}
  <defs>
    <linearGradient id="fbg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${card.bg}"/>
      <stop offset="100%" stop-color="${card.bg2}"/>
    </linearGradient>
    <radialGradient id="fglow" cx="82%" cy="12%" r="72%">
      <stop offset="0%" stop-color="${card.accent}" stop-opacity="0.45"/>
      <stop offset="100%" stop-color="${card.accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="carddark" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#101827"/>
      <stop offset="100%" stop-color="#2a3648"/>
    </linearGradient>
    <filter id="blur16" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="16"/></filter>
    <filter id="blur42" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="42"/></filter>
  </defs>
  <rect width="640" height="640" fill="url(#fbg)"/>
  <rect width="640" height="640" fill="url(#fglow)"/>
  <circle cx="70" cy="600" r="180" fill="${card.accent}" opacity="0.2" filter="url(#blur42)"/>
  <rect width="640" height="640" filter="url(#grain)"/>
  <text x="618" y="612" text-anchor="end" font-family="${FONT}" font-size="248" font-weight="800" letter-spacing="-14" fill="#ffffff" fill-opacity="0.04">${card.initials}</text>
  <rect x="18" y="18" width="604" height="604" rx="38" fill="none" stroke="#ffffff" stroke-opacity="0.12" stroke-width="1.5"/>
  ${feedSceneFns[card.slug]()}
</svg>`;
}

function whyPhoneSvg() {
  const stats = [
    ["Engagement", "37%", "uplift on Crustler"],
    ["Adoption", "70%", "on Dorewa marketplace"],
    ["Ops errors", "&#8722;60%", "fewer at Amazon"],
  ]
    .map(
      ([label, value, sub], i) => `
    <g transform="translate(${60 + i * 192},588)">
      <rect width="178" height="118" rx="26" fill="#ffffff" stroke="#e2ebf2"/>
      <text x="18" y="31" font-family="${FONT}" font-size="11.5" font-weight="600" fill="#64748b">${label}</text>
      <text x="18" y="68" font-family="${FONT}" font-size="28" font-weight="800" letter-spacing="-0.9" fill="#0f172a">${value}</text>
      <text x="18" y="95" font-family="${FONT}" font-size="10.5" font-weight="600" fill="#16a34a">${sub}</text>
    </g>`,
    )
    .join("");

  const flow = [
    {
      n: "01",
      title: "Discover &amp; frame",
      sub: "Interviews · insights · problem",
      status: "Done",
      iconBg: "#e0f2fe",
      iconFg: "#0284c7",
      pillBg: "#dcfce7",
      pillFg: "#15803d",
    },
    {
      n: "02",
      title: "Define &amp; prioritise",
      sub: "PRD · scope · success metrics",
      status: "Now",
      iconBg: "#f3e8ff",
      iconFg: "#7e22ce",
      pillBg: "#e0f2fe",
      pillFg: "#0369a1",
    },
    {
      n: "03",
      title: "Prototype &amp; test",
      sub: "Figma · AI build · feedback",
      status: "Next",
      iconBg: "#fef3c7",
      iconFg: "#b45309",
      pillBg: "#f1f5f9",
      pillFg: "#64748b",
    },
  ]
    .map((row, i) => {
      const y = 790 + i * 86;
      return `
      <rect x="84" y="${y + 19}" width="48" height="48" rx="14" fill="${row.iconBg}"/>
      <text x="108" y="${y + 49}" text-anchor="middle" font-family="${FONT}" font-size="13" font-weight="800" fill="${row.iconFg}">${row.n}</text>
      <text x="146" y="${y + 38}" font-family="${FONT}" font-size="18" font-weight="800" letter-spacing="-0.3" fill="#0f172a">${row.title}</text>
      <text x="146" y="${y + 59}" font-family="${FONT}" font-size="12" font-weight="500" fill="#64748b">${row.sub}</text>
      <rect x="527" y="${y + 23}" width="74" height="30" rx="15" fill="${row.pillBg}"/>
      <text x="564" y="${y + 43}" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="700" fill="${row.pillFg}">${row.status}</text>
      ${i < 2 ? `<line x1="84" y1="${y + 86}" x2="600" y2="${y + 86}" stroke="#0f172a" stroke-opacity="0.06"/>` : ""}`;
    })
    .join("");

  return `${frame(682, 1406)}
  <defs>
    <linearGradient id="pbg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f9fcff"/>
      <stop offset="100%" stop-color="#eef5fa"/>
    </linearGradient>
    <linearGradient id="bluehero" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#00abfa"/>
      <stop offset="100%" stop-color="#0c64df"/>
    </linearGradient>
    <filter id="blur60" x="-70%" y="-70%" width="240%" height="240%"><feGaussianBlur stdDeviation="60"/></filter>
    <clipPath id="scr"><rect x="42" y="42" width="598" height="1322" rx="78"/></clipPath>
  </defs>
  <rect x="16" y="246" width="9" height="86" rx="4.5" fill="#111827"/>
  <rect x="16" y="350" width="9" height="54" rx="4.5" fill="#111827"/>
  <rect x="16" y="418" width="9" height="54" rx="4.5" fill="#111827"/>
  <rect x="657" y="318" width="9" height="118" rx="4.5" fill="#111827"/>
  <rect x="24" y="24" width="634" height="1358" rx="96" fill="#0b1220"/>
  <rect x="26" y="26" width="630" height="1354" rx="94" fill="none" stroke="#2a374a" stroke-width="2"/>
  <g clip-path="url(#scr)">
    <rect x="42" y="42" width="598" height="1322" fill="url(#pbg)"/>
    <circle cx="590" cy="96" r="170" fill="#00abfa" fill-opacity="0.1" filter="url(#blur60)"/>
    <circle cx="80" cy="600" r="170" fill="#fa00dd" fill-opacity="0.06" filter="url(#blur60)"/>
    <text x="86" y="93" font-family="${FONT}" font-size="21" font-weight="700" fill="#0f172a">9:41</text>
    <g fill="#0f172a">
      <rect x="520" y="82" width="4" height="11" rx="1.5" opacity="0.45"/>
      <rect x="527" y="78" width="4" height="15" rx="1.5" opacity="0.65"/>
      <rect x="534" y="74" width="4" height="19" rx="1.5"/>
      <path d="M551 86 a13 13 0 0 1 20 0 M555 90 a8 8 0 0 1 12 0" fill="none" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="561" cy="94" r="2" fill="#0f172a"/>
      <rect x="582" y="76" width="31" height="16" rx="4.5" fill="none" stroke="#0f172a" stroke-width="1.8" opacity="0.45"/>
      <rect x="585" y="79" width="22" height="10" rx="2.5" fill="#0f172a"/>
      <rect x="615" y="81" width="3" height="6" rx="1.5" fill="#0f172a" opacity="0.45"/>
    </g>

    <circle cx="92" cy="178" r="26" fill="#00abfa"/>
    <text x="92" y="184" text-anchor="middle" font-family="${FONT}" font-size="15" font-weight="800" fill="#ffffff">HB</text>
    <text x="132" y="168" font-family="${FONT}" font-size="15" font-weight="500" fill="#64748b">Good morning,</text>
    <text x="132" y="196" font-family="${FONT}" font-size="22" font-weight="800" letter-spacing="-0.4" fill="#0f172a">Hameed</text>
    <circle cx="572" cy="180" r="24" fill="#ffffff" stroke="#dbe6ef" stroke-width="1.5"/>
    <path d="M563 183 a9 9 0 0 1 18 0 M560 183 h24 M572 192 v2.5" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="586" cy="166" r="5" fill="#fa0000" stroke="#ffffff" stroke-width="2"/>
    <text x="60" y="256" font-family="${FONT}" font-size="36" font-weight="800" letter-spacing="-1.2" fill="#0f172a">Product Pulse</text>
    <rect x="512" y="228" width="86" height="32" rx="16" fill="#dcfce7"/>
    <circle cx="530" cy="244" r="4" fill="#16a34a"/>
    <text x="540" y="248" font-family="${FONT}" font-size="11" font-weight="800" letter-spacing="0.6" fill="#15803d">LIVE</text>

    <rect x="60" y="282" width="562" height="286" rx="36" fill="url(#bluehero)"/>
    <circle cx="562" cy="318" r="96" fill="#ffffff" fill-opacity="0.08"/>
    <circle cx="532" cy="300" r="54" fill="none" stroke="#ffffff" stroke-opacity="0.16" stroke-width="2"/>
    <circle cx="566" cy="334" r="26" fill="#ffffff" fill-opacity="0.1"/>
    <text x="92" y="323" font-family="${FONT}" font-size="14" font-weight="600" fill="#ffffff" fill-opacity="0.82">ZakahNisab · 0&#8594;1 build</text>
    <text x="90" y="376" font-family="${FONT}" font-size="36" font-weight="800" letter-spacing="-1.1" fill="#ffffff">From idea to live.</text>
    <text x="92" y="404" font-family="${FONT}" font-size="15.5" font-weight="500" fill="#ffffff" fill-opacity="0.8">Strategy, UX and AI-native build.</text>
    <rect x="478" y="303" width="112" height="32" rx="16" fill="#ffffff" fill-opacity="0.16"/>
    <text x="534" y="323" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="700" fill="#ffffff">Shipped</text>
    <text x="92" y="470" font-family="${FONT}" font-size="14" font-weight="500" fill="#ffffff" fill-opacity="0.8">Roadmap confidence</text>
    <text x="588" y="470" text-anchor="end" font-family="${FONT}" font-size="20" font-weight="800" fill="#ffffff">78%</text>
    <rect x="92" y="488" width="496" height="14" rx="7" fill="#ffffff" fill-opacity="0.22"/>
    <rect x="92" y="488" width="387" height="14" rx="7" fill="#ffffff"/>
    <circle cx="479" cy="495" r="12" fill="#ffffff"/>
    <circle cx="479" cy="495" r="4" fill="#0c64df"/>
    <circle cx="93" cy="538" r="4" fill="#7dd3fc"/>
    <text x="106" y="543" font-family="${FONT}" font-size="12.5" font-weight="600" fill="#ffffff" fill-opacity="0.82">Next milestone · Validate with 5 users</text>

    ${stats}

    <text x="60" y="755" font-family="${FONT}" font-size="22" font-weight="800" letter-spacing="-0.4" fill="#0f172a">Product flow</text>
    <rect x="532" y="732" width="90" height="30" rx="15" fill="#ffffff" stroke="#dbe6ef" stroke-width="1.5"/>
    <text x="577" y="751" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="700" fill="#475569">View all</text>
    <rect x="60" y="776" width="562" height="288" rx="30" fill="#ffffff" stroke="#e2ebf2" stroke-width="1.5"/>
    ${flow}

    <rect x="60" y="1084" width="562" height="126" rx="30" fill="#0f172a"/>
    <text x="88" y="1112" font-family="${FONT}" font-size="10.5" font-weight="700" letter-spacing="1.5" fill="#7dd3fc">NEXT UP</text>
    <text x="88" y="1140" font-family="${FONT}" font-size="19" font-weight="800" letter-spacing="-0.3" fill="#ffffff">Validate with 5 users</text>
    <text x="88" y="1164" font-family="${FONT}" font-size="13" font-weight="500" fill="#ffffff" fill-opacity="0.65">Then ship the smallest working version.</text>
    <circle cx="566" cy="1147" r="26" fill="#00abfa"/>
    <path d="M558 1147 h16 m-6 -6 l6 6 l-6 6" fill="none" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>

    <rect x="110" y="1240" width="462" height="66" rx="33" fill="#ffffff" stroke="#e2ebf2" stroke-width="1.5"/>
    <rect x="124" y="1252" width="102" height="42" rx="21" fill="#e0f5fe"/>
    <g fill="#0284c7">
      <rect x="159" y="1259" width="8" height="8" rx="2"/>
      <rect x="170" y="1259" width="8" height="8" rx="2"/>
      <rect x="159" y="1270" width="8" height="8" rx="2"/>
      <rect x="170" y="1270" width="8" height="8" rx="2"/>
    </g>
    <g fill="#94a3b8">
      <circle cx="275" cy="1262" r="4"/>
      <circle cx="293" cy="1275" r="4"/>
      <path d="M275 1262 L293 1275" stroke="#94a3b8" stroke-width="2"/>
      <rect x="389" y="1273" width="5" height="10" rx="2"/>
      <rect x="398" y="1266" width="5" height="17" rx="2"/>
      <rect x="407" y="1269" width="5" height="14" rx="2"/>
      <path d="M512 1266 h18 M521 1266 v18 M512 1275 h18" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    </g>
    <text x="175" y="1295" text-anchor="middle" font-family="${FONT}" font-size="8.5" font-weight="700" fill="#0284c7">Overview</text>
    <text x="284" y="1295" text-anchor="middle" font-family="${FONT}" font-size="8.5" font-weight="600" fill="#94a3b8">Flows</text>
    <text x="400" y="1295" text-anchor="middle" font-family="${FONT}" font-size="8.5" font-weight="600" fill="#94a3b8">Metrics</text>
    <text x="520" y="1295" text-anchor="middle" font-family="${FONT}" font-size="8.5" font-weight="600" fill="#94a3b8">More</text>
    <rect x="276" y="1332" width="130" height="6" rx="3" fill="#0f172a" opacity="0.2"/>
  </g>
  <rect x="42" y="42" width="598" height="1322" rx="78" fill="none" stroke="#ffffff" stroke-opacity="0.08" stroke-width="2"/>
  <rect x="262" y="62" width="158" height="38" rx="19" fill="#0b1220"/>
  <circle cx="394" cy="81" r="5" fill="#1e293b"/>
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

async function rasterizeWebp(svg, file, width, height, quality = 90) {
  mkdirSync(path.dirname(file), { recursive: true });
  await sharp(Buffer.from(svg))
    .resize(width, height)
    .webp({ quality, alphaQuality: 100, effort: 6 })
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
    await rasterize(workArtSvg(c), path.join(PUBLIC, "images", "covers", "art", `${c.slug}.png`), 1600, 1000);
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

  console.log("Hero feed artwork...");
  for (const card of feeds) {
    await rasterizeWebp(
      feedSvg(card),
      path.join(PUBLIC, "images", "site", `feed-${String(card.n).padStart(2, "0")}.webp`),
      720,
      720,
      88,
    );
  }

  console.log("Why-me phone mockup...");
  await rasterizeWebp(
    whyPhoneSvg(),
    path.join(PUBLIC, "images", "site", "why-phone.webp"),
    720,
    1484,
    90,
  );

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
