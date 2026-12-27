const FONT = "'Segoe UI', Arial, sans-serif";

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/'/g, "&apos;")
    .replace(/"/g, "&quot;");

function T(x, y, str, size = 16, fill = "#111", weight = 500, anchor = "start", extra = "") {
  return `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" ${extra}>${esc(str)}</text>`;
}

function star(cx, cy, r, fill, inner = 0.45) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * inner : r;
    pts.push(`${(cx + Math.cos(a) * rr).toFixed(1)},${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(" ")}" fill="${fill}"/>`;
}

function check(cx, cy, r = 12, fill = "#16A34A", color = "#fff") {
  const w = Math.max(2, r * 0.22);
  const x1 = (cx - r * 0.42).toFixed(1);
  const x2 = (r * 0.28).toFixed(1);
  const x3 = (r * 0.3).toFixed(1);
  const x4 = (r * 0.56).toFixed(1);
  const y4 = (-r * 0.62).toFixed(1);
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/><path d="M${x1} ${cy} l${x2} ${x3} l${x4} ${y4}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function ticks(x, y, color = "#53BDEB") {
  return `<path d="M${x} ${y} l5 5 l9 -11 M${x + 9} ${y} l5 5 l9 -11" fill="none" stroke="${color}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function artFrame({ bg1, bg2, halo, ink = "#09090b", index, content, watermark = 0.06 }) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1600" y2="1000" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${bg1}"/>
      <stop offset="1" stop-color="${bg2}"/>
    </linearGradient>
    <radialGradient id="halo" cx="50%" cy="32%" r="60%">
      <stop offset="0" stop-color="${halo}" stop-opacity="0.95"/>
      <stop offset="1" stop-color="${halo}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="floor" x1="0" y1="600" x2="0" y2="1000" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${ink}" stop-opacity="0"/>
      <stop offset="1" stop-color="${ink}" stop-opacity="0.1"/>
    </linearGradient>
    <pattern id="dots" width="34" height="34" patternUnits="userSpaceOnUse">
      <circle cx="2" cy="2" r="1.6" fill="${ink}" fill-opacity="0.11"/>
    </pattern>
    <filter id="blur20" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="22"/></filter>
    <filter id="blur8" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="8"/></filter>
    <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.03 0"/></filter>
  </defs>
  <rect width="1600" height="1000" fill="url(#bg)"/>
  <rect width="1600" height="1000" fill="url(#halo)"/>
  <rect width="1600" height="1000" fill="url(#dots)"/>
  <text x="56" y="314" font-family="${FONT}" font-size="340" font-weight="700" fill="${ink}" fill-opacity="${watermark}" letter-spacing="-16">${esc(index)}</text>
  ${content}
  <rect width="1600" height="1000" filter="url(#grain)"/>
  <rect width="1600" height="1000" fill="url(#floor)"/>
</svg>`;
}

function tag({ label, dot, bg = "#ffffff", color = "#09090b", x = 76, y = 58 }) {
  const w = Math.round(58 + label.length * 11.4);
  return `<g>
    <rect x="${x}" y="${y + 8}" width="${w}" height="50" rx="25" fill="#020617" opacity="0.14" filter="url(#blur8)"/>
    <rect x="${x}" y="${y}" width="${w}" height="50" rx="25" fill="${bg}"/>
    <circle cx="${x + 26}" cy="${y + 25}" r="7" fill="${dot}"/>
    ${T(x + 44, y + 32, label, 19, color, 600)}
  </g>`;
}

function phone({ id, x, y, w = 340, rotate = 0, body = "#0B141A", screen = "#ffffff", inner }) {
  const h = Math.round(w * 2.03);
  const r = Math.round(w * 0.14);
  return `<g transform="translate(${x} ${y}) rotate(${rotate} ${w / 2} ${h / 2})">
    <rect x="12" y="26" width="${w}" height="${h}" rx="${r}" fill="#020617" opacity="0.28" filter="url(#blur20)"/>
    <rect width="${w}" height="${h}" rx="${r}" fill="${body}"/>
    <rect x="8" y="8" width="${w - 16}" height="${h - 16}" rx="${r - 7}" fill="${screen}"/>
    <clipPath id="${id}"><rect x="8" y="8" width="${w - 16}" height="${h - 16}" rx="${r - 7}"/></clipPath>
    <g clip-path="url(#${id})">${inner}</g>
    <rect x="${w / 2 - 38}" y="19" width="76" height="22" rx="11" fill="${body}" opacity="0.94"/>
    <rect x="${w / 2 - 18}" y="23" width="36" height="4" rx="2" fill="#ffffff" opacity="0.22"/>
  </g>`;
}

function panel({ id, x, y, w, h, rotate = 0, fill = "#ffffff", rx = 26, inner }) {
  return `<g transform="translate(${x} ${y}) rotate(${rotate} ${w / 2} ${h / 2})">
    <rect x="10" y="20" width="${w}" height="${h}" rx="${rx}" fill="#020617" opacity="0.2" filter="url(#blur20)"/>
    <rect width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>
    <clipPath id="${id}"><rect width="${w}" height="${h}" rx="${rx}"/></clipPath>
    <g clip-path="url(#${id})">${inner}</g>
  </g>`;
}

const scenes = {};

scenes.zakahnisab = (index) =>
  artFrame({
    bg1: "#ECF9F1",
    bg2: "#CFEBDD",
    halo: "#FFFFFF",
    ink: "#0B3B2E",
    index,
    content: `
    <circle cx="1120" cy="380" r="340" fill="none" stroke="#0E9F6E" stroke-opacity="0.12" stroke-width="2"/>
    <circle cx="1120" cy="380" r="270" fill="none" stroke="#0E9F6E" stroke-opacity="0.09" stroke-width="2"/>
    ${tag({ label: "ZakahNisab", dot: "#0E9F6E", color: "#0B3B2E" })}
    ${tag({ label: "FinTech · AI", dot: "#F4B740", x: 1240, y: 58, bg: "#0B3B2E", color: "#FFFFFF" })}

    ${panel({
      id: "zk-card",
      x: 220,
      y: 168,
      w: 440,
      h: 260,
      rotate: -3,
      inner: `
      <rect x="26" y="24" width="38" height="38" rx="12" fill="#E3F5EB"/>
      <path d="M45 34 v18 M36 43 h18" stroke="#0E9F6E" stroke-width="4" stroke-linecap="round"/>
      ${T(78, 50, "Zakat overview", 20, "#0B3B2E", 650)}
      ${T(400, 47, "LIVE", 11, "#0E9F6E", 700, "end", 'letter-spacing="1"')}
      ${T(28, 98, "Nisab threshold", 13, "#6B887B", 500)}
      ${T(28, 138, "₦2,450,000", 34, "#0B3B2E", 700)}
      <rect x="28" y="160" width="384" height="12" rx="6" fill="#E4F3EA"/>
      <rect x="28" y="160" width="300" height="12" rx="6" fill="#F4B740"/>
      ${T(28, 198, "78% of nisab met", 13, "#4E6D60", 600)}
      <rect x="260" y="178" width="152" height="30" rx="15" fill="#FEF3C7"/>
      ${T(336, 198, "2.5% rate", 13, "#946408", 700, "middle")}
      `,
    })}

    <g>
      <ellipse cx="450" cy="694" rx="190" ry="30" fill="#0B3B2E" opacity="0.12" filter="url(#blur20)"/>
      <ellipse cx="340" cy="650" rx="92" ry="24" fill="#D99A1F"/>
      <rect x="248" y="610" width="184" height="40" fill="#E7B53C"/>
      <ellipse cx="340" cy="610" rx="92" ry="24" fill="#F4B740"/>
      <ellipse cx="340" cy="636" rx="92" ry="24" fill="#D99A1F"/>
      <rect x="248" y="596" width="184" height="40" fill="#E7B53C"/>
      <ellipse cx="340" cy="596" rx="92" ry="24" fill="#FFD166"/>
      <ellipse cx="340" cy="596" rx="64" ry="15" fill="none" stroke="#D99A1F" stroke-width="2"/>
      <circle cx="540" cy="540" r="80" fill="#F4B740"/>
      <circle cx="540" cy="540" r="66" fill="none" stroke="#D99A1F" stroke-width="3"/>
      <path d="M558 500 a44 44 0 1 0 0 80 a34 34 0 1 1 0 -80z" fill="#FFF8E1"/>
      ${star(577, 540, 8, "#FFF8E1")}
      <circle cx="590" cy="620" r="22" fill="#F4B740"/>
      <circle cx="520" cy="650" r="16" fill="#FFD166"/>
    </g>

    ${panel({
      id: "zk-badge",
      x: 1136,
      y: 170,
      w: 310,
      h: 128,
      rotate: 2,
      inner: `
      <circle cx="46" cy="46" r="22" fill="#E3F5EB"/>
      <path d="M46 31 l5 10 l11 2 l-8 8 l2 11 l-10 -5 l-10 5 l2 -11 l-8 -8 l11 -2z" fill="#0E9F6E"/>
      ${T(82, 42, "AI guidance", 15, "#0B3B2E", 650)}
      ${T(82, 66, "Personalised · private", 13, "#6B887B", 500)}
      ${T(26, 106, "Review due in 12 days", 14, "#0E9F6E", 600)}
      `,
    })}

    ${phone({
      id: "zk-phone",
      x: 790,
      y: 84,
      w: 340,
      body: "#0B3B2E",
      screen: "#F7FBF8",
      inner: `
      <rect width="340" height="160" fill="#0E9F6E"/>
      <circle cx="296" cy="70" r="22" fill="#FFFFFF" opacity="0.16"/>
      ${T(24, 62, "ZakahNisab", 23, "#FFFFFF", 700)}
      ${T(24, 88, "Assalamu alaikum, Hameed", 13, "#D1FAE5", 500)}
      <rect x="20" y="118" width="300" height="124" rx="20" fill="#FFFFFF"/>
      ${T(40, 150, "Estimated Zakat due", 13, "#5B7A6E", 500)}
      ${T(40, 190, "₦2,450,000", 30, "#0B3B2E", 700)}
      <rect x="232" y="134" width="70" height="26" rx="13" fill="#FEF3C7"/>
      ${T(267, 152, "2.5%", 13, "#946408", 700, "middle")}
      ${T(40, 218, "Next review · 12 Ramadan", 12, "#8AA69A", 500)}
      ${T(24, 282, "Nisab progress", 14, "#0B3B2E", 650)}
      ${T(316, 282, "78%", 13, "#0E9F6E", 700, "end")}
      <rect x="24" y="294" width="292" height="12" rx="6" fill="#E4F3EA"/>
      <rect x="24" y="294" width="228" height="12" rx="6" fill="#F4B740"/>
      <rect x="24" y="330" width="92" height="76" rx="16" fill="#F1F8F4"/>
      ${T(40, 356, "Cash", 12, "#6B887B", 500)}
      ${T(40, 386, "₦3.2m", 16, "#0B3B2E", 700)}
      <rect x="124" y="330" width="92" height="76" rx="16" fill="#F1F8F4"/>
      ${T(140, 356, "Gold", 12, "#6B887B", 500)}
      ${T(140, 386, "120g", 16, "#0B3B2E", 700)}
      <rect x="224" y="330" width="92" height="76" rx="16" fill="#F1F8F4"/>
      ${T(240, 356, "Stocks", 12, "#6B887B", 500)}
      ${T(240, 386, "₦1.8m", 16, "#0B3B2E", 700)}
      <rect x="24" y="430" width="292" height="82" rx="16" fill="#FFF8E7"/>
      <circle cx="48" cy="462" r="15" fill="#F4B740"/>
      ${star(48, 462, 8, "#FFFFFF")}
      ${T(74, 458, "Nisab met · 2.5% applies", 13, "#7A5A10", 650)}
      ${T(74, 482, "AI checked your assets", 12, "#9A7A2E", 500)}
      <rect x="24" y="574" width="292" height="52" rx="18" fill="#0E9F6E"/>
      ${T(170, 606, "Calculate Zakat  →", 15, "#FFFFFF", 650, "middle")}
      <rect x="24" y="650" width="292" height="2" fill="#E4F3EA"/>
      <circle cx="70" cy="674" r="6" fill="#0E9F6E"/>
      <circle cx="130" cy="674" r="6" fill="#D6E7DD"/>
      <circle cx="190" cy="674" r="6" fill="#D6E7DD"/>
      <circle cx="250" cy="674" r="6" fill="#D6E7DD"/>
      `,
    })}
    `,
  });
scenes.nis = (index) =>
  artFrame({
    bg1: "#EEF6EF",
    bg2: "#D3E8D8",
    halo: "#FFFFFF",
    ink: "#0B2E20",
    index,
    content: `
    ${tag({ label: "Nigerian Immigration Service", dot: "#008751", color: "#0B2E20" })}
    ${tag({ label: "AI document processing", dot: "#0B5D3B", x: 1176, y: 58, bg: "#0B2E20", color: "#FFFFFF" })}

    ${panel({
      id: "nis-page",
      x: 300,
      y: 170,
      w: 370,
      h: 430,
      rotate: 4,
      fill: "#FCFDFB",
      inner: `
      <rect width="370" height="60" fill="#008751"/>
      ${T(24, 38, "FEDERAL REPUBLIC OF NIGERIA", 13, "#FFFFFF", 700, "start", 'letter-spacing="1.2"')}
      ${T(24, 92, "PASSPORT APPLICATION", 18, "#0B2E20", 700)}
      ${T(24, 116, "Form A · Renewal", 12, "#7D9486", 500)}
      <rect x="24" y="138" width="112" height="144" rx="8" fill="#DCEBE4"/>
      <circle cx="80" cy="188" r="26" fill="#9FB9AD"/>
      <path d="M42 268 q38 -52 76 0z" fill="#9FB9AD"/>
      <path d="M164 152 h150 M164 178 h120 M164 204 h136 M164 230 h96 M164 256 h126" stroke="#C8D7CF" stroke-width="10" stroke-linecap="round"/>
      ${T(24, 320, "SURNAME", 10, "#7D9486", 600, "start", 'letter-spacing="1.2"')}
      ${T(24, 344, "BELLO", 16, "#0B2E20", 700)}
      ${T(196, 320, "GIVEN NAMES", 10, "#7D9486", 600, "start", 'letter-spacing="1.2"')}
      ${T(196, 344, "HAMEED", 16, "#0B2E20", 700)}
      <rect x="24" y="368" width="322" height="38" rx="8" fill="#EAF3ED"/>
      ${T(36, 392, "P<NGA BELLO<<HAMEED<<<<<<<<<<<<<<", 11, "#4B6558", 600, "start", 'letter-spacing="1.1"')}
      `,
    })}

    <g transform="rotate(-7 360 440)">
      <rect x="246" y="250" width="280" height="392" rx="22" fill="#020617" opacity="0.24" filter="url(#blur20)"/>
      <rect x="230" y="234" width="280" height="392" rx="22" fill="#0B5D3B"/>
      <rect x="242" y="246" width="256" height="368" rx="15" fill="none" stroke="#D8B84A" stroke-width="2" stroke-opacity="0.75"/>
      <circle cx="370" cy="326" r="38" fill="none" stroke="#D8B84A" stroke-width="3"/>
      <path d="M370 296 l8 18 l20 3 l-14 14 l3 20 l-17 -9 l-17 9 l3 -20 l-14 -14 l20 -3z" fill="#D8B84A"/>
      ${T(370, 402, "FEDERAL REPUBLIC", 14, "#F4E8B8", 600, "middle", 'letter-spacing="1.6"')}
      ${T(370, 426, "OF NIGERIA", 14, "#F4E8B8", 600, "middle", 'letter-spacing="1.6"')}
      ${T(370, 482, "PASSPORT", 30, "#FFFFFF", 700, "middle", 'letter-spacing="2.5"')}
      <rect x="334" y="516" width="72" height="44" rx="4" fill="none" stroke="#D8B84A" stroke-width="2"/>
      <line x1="370" y1="520" x2="370" y2="556" stroke="#D8B84A" stroke-width="2"/>
      <circle cx="352" cy="538" r="8" fill="none" stroke="#D8B84A" stroke-width="2"/>
      <path d="M388 530 h8 M388 538 h8 M388 546 h8" stroke="#D8B84A" stroke-width="2"/>
      ${T(370, 592, "INTERNATIONAL", 11, "#CFE6D7", 600, "middle", 'letter-spacing="2"')}
    </g>

    ${panel({
      id: "nis-ai",
      x: 1140,
      y: 158,
      w: 306,
      h: 152,
      rotate: 2,
      inner: `
      ${T(24, 42, "AI document review", 14, "#587468", 600)}
      ${T(24, 86, "98%", 38, "#0B5D3B", 700)}
      <rect x="150" y="68" width="130" height="10" rx="5" fill="#E1F0E7"/>
      <rect x="150" y="68" width="126" height="10" rx="5" fill="#008751"/>
      ${T(150, 100, "Accuracy score", 12, "#7D9486", 500)}
      ${check(36, 118, 11, "#008751")}
      ${T(58, 123, "All checks passed", 13, "#0B5D3B", 600)}
      `,
    })}

    ${phone({
      id: "nis-phone",
      x: 800,
      y: 82,
      w: 340,
      body: "#0B2E20",
      screen: "#F7FAF8",
      inner: `
      <rect width="340" height="158" fill="#008751"/>
      <circle cx="46" cy="66" r="22" fill="#FFFFFF" opacity="0.16"/>
      ${T(46, 73, "N", 21, "#FFFFFF", 700, "middle")}
      ${T(80, 62, "Nigerian Immigration", 18, "#FFFFFF", 700)}
      ${T(80, 84, "Service · e-Passport", 13, "#CFEBDD", 500)}
      ${T(24, 132, "Application · Renewal", 13, "#D9F2E3", 600)}
      <rect x="20" y="144" width="300" height="194" rx="20" fill="#FFFFFF"/>
      ${T(40, 177, "Application status", 13, "#6D877A", 500)}
      <rect x="224" y="158" width="78" height="28" rx="14" fill="#DCFCE7"/>
      ${T(263, 177, "Approved", 13, "#166534", 700, "middle")}
      <line x1="50" y1="226" x2="50" y2="302" stroke="#CBE6D6" stroke-width="3"/>
      ${check(50, 226, 11, "#008751")}
      ${T(74, 230, "Documents verified", 14, "#0B2E20", 600)}
      ${T(74, 250, "AI pre-check complete", 12, "#8AA096", 500)}
      ${check(50, 272, 11, "#008751")}
      ${T(74, 276, "Biometrics captured", 14, "#0B2E20", 600)}
      ${T(74, 296, "At Abuja centre", 12, "#8AA096", 500)}
      <circle cx="50" cy="316" r="10" fill="#E7F0EB"/>
      ${T(74, 321, "Ready for collection", 14, "#0B2E20", 600)}
      ${T(24, 374, "Documents", 15, "#0B2E20", 700)}
      ${check(40, 400, 10, "#DCFCE7", "#008751")}
      ${T(62, 405, "Passport photograph", 14, "#274437", 500)}
      ${T(306, 405, "Verified", 12, "#008751", 600, "end")}
      ${check(40, 438, 10, "#DCFCE7", "#008751")}
      ${T(62, 443, "Proof of address", 14, "#274437", 500)}
      ${T(306, 443, "Verified", 12, "#008751", 600, "end")}
      <rect x="24" y="478" width="108" height="108" rx="14" fill="#FFFFFF" stroke="#DCEBE2" stroke-width="2"/>
      <g fill="#0B2E20">
        <rect x="38" y="492" width="24" height="24" rx="3"/>
        <rect x="66" y="492" width="12" height="12" rx="2"/>
        <rect x="82" y="492" width="12" height="12" rx="2"/>
        <rect x="98" y="492" width="20" height="10" rx="2"/>
        <rect x="38" y="520" width="12" height="20" rx="2"/>
        <rect x="54" y="520" width="30" height="12" rx="2"/>
        <rect x="88" y="508" width="12" height="16" rx="2"/>
        <rect x="104" y="520" width="14" height="20" rx="2"/>
        <rect x="38" y="546" width="36" height="12" rx="2"/>
        <rect x="78" y="536" width="12" height="28" rx="2"/>
        <rect x="94" y="548" width="24" height="16" rx="2"/>
        <rect x="38" y="562" width="14" height="12" rx="2"/>
        <rect x="58" y="562" width="20" height="12" rx="2"/>
        <rect x="88" y="566" width="10" height="8" rx="2"/>
        <rect x="104" y="568" width="14" height="8" rx="2"/>
      </g>
      ${T(146, 520, "Scan to verify", 13, "#0B5D3B", 650)}
      ${T(146, 544, "Digital travel document", 12, "#7D9486", 500)}
      ${T(146, 568, "SHA-256 secured", 12, "#7D9486", 500)}
      <rect x="24" y="604" width="292" height="50" rx="17" fill="#008751"/>
      ${T(170, 635, "Download e-Passport", 15, "#FFFFFF", 650, "middle")}
      `,
    })}
    `,
  });
scenes.amazon = (index) =>
  artFrame({
    bg1: "#FFF8EC",
    bg2: "#FFE2B8",
    halo: "#FFFFFF",
    ink: "#131A22",
    index,
    content: `
    ${tag({ label: "amazon shopfloor", dot: "#FF9900", color: "#131A22" })}
    ${tag({ label: "Logistics · UX audit", dot: "#FF9900", x: 1200, y: 58, bg: "#131A22", color: "#FFFFFF" })}

    ${panel({
      id: "amz-kpi",
      x: 214,
      y: 156,
      w: 416,
      h: 158,
      rotate: -2,
      inner: `
      ${T(26, 42, "Pick rate", 13, "#7A6A56", 600, "start", 'letter-spacing="0.6"')}
      ${T(26, 88, "+24%", 36, "#131A22", 700)}
      <rect x="196" y="58" width="20" height="50" rx="5" fill="#FFD18A"/>
      <rect x="224" y="40" width="20" height="68" rx="5" fill="#FFB347"/>
      <rect x="252" y="50" width="20" height="58" rx="5" fill="#FF9900"/>
      <rect x="280" y="24" width="20" height="84" rx="5" fill="#FF9900"/>
      <rect x="308" y="14" width="20" height="94" rx="5" fill="#E07B00"/>
      <path d="M322 114 q34 6 70 -18" fill="none" stroke="#131A22" stroke-width="2.5" stroke-dasharray="4 5"/>
      ${T(26, 130, "Live across 3 fulfilment centres", 13, "#7A6A56", 500)}
      `,
    })}

    <g>
      <ellipse cx="460" cy="690" rx="240" ry="34" fill="#131A22" opacity="0.14" filter="url(#blur20)"/>
      <rect x="470" y="360" width="204" height="188" rx="8" fill="#D39A5B"/>
      <rect x="470" y="360" width="204" height="34" rx="8" fill="#E2B076"/>
      <rect x="556" y="360" width="34" height="188" fill="#E8C28F" opacity="0.85"/>
      <rect x="492" y="416" width="88" height="62" rx="4" fill="#FFFFFF" opacity="0.9"/>
      <path d="M508 448 q30 22 60 -2" fill="none" stroke="#131A22" stroke-width="3" stroke-linecap="round"/>
      <path d="M566 444 l4 6 l-8 1" fill="none" stroke="#131A22" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <g stroke="#131A22" stroke-width="4">
        <line x1="500" y1="430" x2="500" y2="464"/>
        <line x1="510" y1="430" x2="510" y2="464"/>
        <line x1="520" y1="430" x2="520" y2="464"/>
        <line x1="534" y1="430" x2="534" y2="464"/>
        <line x1="548" y1="430" x2="548" y2="464"/>
      </g>

      <rect x="216" y="468" width="284" height="208" rx="10" fill="#C98D4F"/>
      <rect x="216" y="468" width="284" height="42" rx="10" fill="#DFAE70"/>
      <rect x="336" y="468" width="42" height="208" fill="#E8C28F" opacity="0.9"/>
      <rect x="248" y="534" width="74" height="54" rx="4" fill="#FFFFFF"/>
      ${T(260, 558, "A-12", 17, "#131A22", 700)}
      ${T(260, 578, "3 units", 12, "#5B6570", 500)}
      <rect x="388" y="536" width="86" height="60" rx="4" fill="#FFFFFF"/>
      <path d="M404 576 q28 18 54 -2" fill="none" stroke="#FF9900" stroke-width="4" stroke-linecap="round"/>
      <path d="M454 570 l6 8 l-10 1" fill="none" stroke="#FF9900" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <g stroke="#131A22" stroke-width="3.5">
        <line x1="404" y1="548" x2="404" y2="566"/>
        <line x1="414" y1="548" x2="414" y2="566"/>
        <line x1="424" y1="548" x2="424" y2="566"/>
        <line x1="438" y1="548" x2="438" y2="566"/>
        <line x1="452" y1="548" x2="452" y2="566"/>
      </g>
      ${T(248, 640, "PRIORITY", 12, "#5C3A18", 700, "start", 'letter-spacing="1.5"')}
      ${T(248, 660, "FBA · Standard", 12, "#FFF4E2", 600)}
      <rect x="640" y="520" width="78" height="120" rx="7" fill="#D9A066"/>
      <rect x="640" y="520" width="78" height="24" rx="7" fill="#E9BE89"/>
      <rect x="670" y="520" width="18" height="120" fill="#F0D1A5" opacity="0.8"/>
      <rect x="652" y="562" width="40" height="28" rx="3" fill="#FFFFFF"/>
      <path d="M658 579 q12 8 28 -2" fill="none" stroke="#FF9900" stroke-width="2.5" stroke-linecap="round"/>
    </g>

    ${phone({
      id: "amz-phone",
      x: 800,
      y: 82,
      w: 340,
      body: "#111827",
      screen: "#F8FAFC",
      inner: `
      <rect width="340" height="170" fill="#131A22"/>
      ${T(24, 64, "amazon", 27, "#FFFFFF", 700, "start", 'letter-spacing="-0.8"')}
      <path d="M52 78 q38 26 78 2" fill="none" stroke="#FF9900" stroke-width="5" stroke-linecap="round"/>
      <path d="M120 74 l13 7 l-15 4" fill="none" stroke="#FF9900" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      ${T(24, 126, "SHOPFLOOR", 12, "#FFB347", 700, "start", 'letter-spacing="2"')}
      <circle cx="292" cy="80" r="22" fill="#FF9900"/>
      ${T(292, 86, "HB", 13, "#131A22", 700, "middle")}
      ${T(24, 210, "Pick route · A12", 17, "#131A22", 700)}
      ${T(304, 210, "04 / 12", 13, "#6B7280", 600, "end")}
      <rect x="24" y="228" width="292" height="186" rx="18" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
      <rect x="44" y="250" width="40" height="132" rx="5" fill="#FFE2B8"/>
      <rect x="98" y="250" width="40" height="132" rx="5" fill="#E5E7EB"/>
      <rect x="152" y="250" width="40" height="132" rx="5" fill="#FFE2B8"/>
      <rect x="206" y="250" width="40" height="132" rx="5" fill="#E5E7EB"/>
      <rect x="260" y="250" width="36" height="132" rx="5" fill="#E5E7EB"/>
      <path d="M64 360 L64 314 L118 314 L118 278 L172 278 L172 330 L226 330 L226 286 L278 286" fill="none" stroke="#FF9900" stroke-width="4" stroke-dasharray="8 7" stroke-linecap="round"/>
      <circle cx="64" cy="360" r="9" fill="#FF9900"/>
      <circle cx="118" cy="278" r="8" fill="#131A22"/>
      <circle cx="226" cy="328" r="8" fill="#131A22"/>
      <circle cx="278" cy="286" r="12" fill="#FF9900"/>
      ${T(278, 291, "4", 12, "#131A22", 700, "middle")}
      <rect x="24" y="438" width="292" height="132" rx="18" fill="#FFFFFF" stroke="#E5E7EB" stroke-width="2"/>
      <rect x="42" y="458" width="48" height="58" rx="10" fill="#FFE2B8"/>
      <path d="M52 486 q14 12 28 0" fill="none" stroke="#131A22" stroke-width="3" stroke-linecap="round"/>
      ${T(106, 474, "Next pick", 13, "#6B7280", 600)}
      ${T(106, 500, "Bin A-12 · 3 units", 17, "#131A22", 700)}
      ${T(106, 526, "Zone B · Aisle 4", 12, "#6B7280", 500)}
      <rect x="106" y="540" width="184" height="8" rx="4" fill="#F1F2F4"/>
      <rect x="106" y="540" width="66" height="8" rx="4" fill="#FF9900"/>
      <rect x="24" y="598" width="292" height="52" rx="17" fill="#FF9900"/>
      ${T(170, 630, "Scan package", 16, "#131A22", 700, "middle")}
      <g stroke="#131A22" stroke-width="3" opacity="0.55">
        <line x1="84" y1="666" x2="84" y2="682"/>
        <line x1="98" y1="666" x2="98" y2="682"/>
        <line x1="108" y1="666" x2="108" y2="682"/>
        <line x1="124" y1="666" x2="124" y2="682"/>
        <line x1="140" y1="666" x2="140" y2="682"/>
        <line x1="154" y1="666" x2="154" y2="682"/>
        <line x1="170" y1="666" x2="170" y2="682"/>
        <line x1="184" y1="666" x2="184" y2="682"/>
        <line x1="200" y1="666" x2="200" y2="682"/>
        <line x1="214" y1="666" x2="214" y2="682"/>
        <line x1="230" y1="666" x2="230" y2="682"/>
        <line x1="240" y1="666" x2="240" y2="682"/>
      </g>
      `,
    })}
    `,
  });
scenes.renteasy = (index) =>
  artFrame({
    bg1: "#EEF6FF",
    bg2: "#C9E0FF",
    halo: "#FFFFFF",
    ink: "#0F2A4A",
    index,
    content: `
    ${tag({ label: "RentEasy", dot: "#2563EB", color: "#0F2A4A" })}
    ${tag({ label: "PropTech · PRD", dot: "#14B8A6", x: 1310, y: 58, bg: "#0F2A4A", color: "#FFFFFF" })}

    ${panel({
      id: "re-house",
      x: 198,
      y: 164,
      w: 488,
      h: 360,
      rotate: -2,
      inner: `
      <rect width="488" height="252" fill="#DCEFFF"/>
      <circle cx="394" cy="64" r="34" fill="#FFD166"/>
      <circle cx="96" cy="72" r="30" fill="#FFFFFF" opacity="0.85"/>
      <circle cx="122" cy="66" r="40" fill="#FFFFFF" opacity="0.85"/>
      <circle cx="154" cy="76" r="24" fill="#FFFFFF" opacity="0.85"/>
      <path d="M0 224 Q120 194 250 218 T488 210 L488 260 L0 260 Z" fill="#BFE3CE"/>
      <rect x="92" y="226" width="300" height="12" rx="6" fill="#9BCAB2"/>
      <rect x="150" y="116" width="190" height="114" rx="6" fill="#FFFFFF"/>
      <path d="M128 126 L245 58 L362 126 Z" fill="#0F2A4A"/>
      <path d="M152 122 L245 70 L338 122 Z" fill="#2563EB"/>
      <rect x="228" y="164" width="34" height="66" rx="4" fill="#2563EB"/>
      <circle cx="254" cy="198" r="2.5" fill="#FFFFFF"/>
      <rect x="172" y="148" width="36" height="34" rx="4" fill="#BFDBFE"/>
      <rect x="282" y="148" width="36" height="34" rx="4" fill="#BFDBFE"/>
      <rect x="172" y="196" width="34" height="34" rx="4" fill="#BFDBFE"/>
      <rect x="284" y="196" width="34" height="34" rx="4" fill="#BFDBFE"/>
      <rect x="86" y="196" width="34" height="24" rx="8" fill="#2563EB"/>
      <rect x="372" y="192" width="34" height="28" rx="8" fill="#14B8A6"/>
      <rect x="70" y="220" width="10" height="26" rx="4" fill="#6B4A2F"/>
      <circle cx="75" cy="196" r="32" fill="#34A36B"/>
      <circle cx="52" cy="206" r="24" fill="#2F915E"/>
      <circle cx="98" cy="208" r="22" fill="#45B37A"/>
      <rect x="414" y="218" width="10" height="28" rx="4" fill="#6B4A2F"/>
      <circle cx="419" cy="192" r="30" fill="#34A36B"/>
      <circle cx="442" cy="204" r="23" fill="#2F915E"/>
      <rect x="24" y="274" width="264" height="22" rx="8" fill="#EFF6FF"/>
      ${T(38, 290, "2 Bed Duplex · Lekki Phase 1", 15, "#0F2A4A", 650)}
      ${T(24, 330, "₦2,400,000", 22, "#2563EB", 700)}
      ${T(170, 330, "/ year", 13, "#6C8198", 500)}
      <rect x="318" y="304" width="146" height="34" rx="17" fill="#D9F7EF"/>
      ${check(338, 321, 10, "#14B8A6")}
      ${T(356, 326, "Verified landlord", 12, "#0F766E", 650)}
      `,
    })}

    ${panel({
      id: "re-lease",
      x: 1136,
      y: 486,
      w: 306,
      h: 156,
      rotate: 2,
      inner: `
      ${T(24, 42, "Digital lease", 13, "#6C8198", 600)}
      ${check(38, 82, 16, "#2563EB")}
      ${T(64, 76, "Signed by both parties", 14, "#0F2A4A", 650)}
      ${T(64, 98, "Move-in 01 Jul · 12 months", 12, "#6C8198", 500)}
      <line x1="24" y1="120" x2="282" y2="120" stroke="#E4ECF6"/>
      <circle cx="42" cy="136" r="12" fill="#2563EB"/>
      ${T(42, 141, "A", 11, "#FFFFFF", 700, "middle")}
      <circle cx="64" cy="136" r="12" fill="#14B8A6"/>
      ${T(64, 141, "T", 11, "#FFFFFF", 700, "middle")}
      ${T(88, 141, "Landlord + tenant", 12, "#6C8198", 500)}
      `,
    })}

    <circle cx="612" cy="602" r="54" fill="#FFFFFF"/>
    <circle cx="612" cy="602" r="54" fill="none" stroke="#BFDBFE" stroke-width="2"/>
    <circle cx="592" cy="592" r="13" fill="none" stroke="#2563EB" stroke-width="4"/>
    <path d="M602 602 L636 636 M624 624 l8 8 M634 634 l8 8" stroke="#2563EB" stroke-width="6" stroke-linecap="round"/>

    ${phone({
      id: "re-phone",
      x: 800,
      y: 82,
      w: 340,
      body: "#0F2A4A",
      screen: "#F8FBFF",
      inner: `
      <rect width="340" height="146" fill="#FFFFFF"/>
      ${T(24, 62, "RentEasy", 22, "#2563EB", 700, "start", 'letter-spacing="-0.5"')}
      <circle cx="296" cy="56" r="20" fill="#EAF2FF"/>
      ${T(296, 61, "HB", 11, "#2563EB", 700, "middle")}
      <rect x="24" y="84" width="292" height="42" rx="21" fill="#F1F6FD"/>
      <circle cx="46" cy="105" r="7" fill="none" stroke="#6C8198" stroke-width="2.5"/>
      <line x1="51" y1="110" x2="57" y2="116" stroke="#6C8198" stroke-width="2.5" stroke-linecap="round"/>
      ${T(68, 110, "Lekki, Lagos", 14, "#52677D", 500)}
      <rect x="0" y="146" width="340" height="280" fill="#DCEFFF"/>
      <path d="M-20 210 L360 186 M-10 320 L370 280 M60 140 L120 430 M230 140 L280 430" stroke="#FFFFFF" stroke-width="14" opacity="0.85"/>
      <path d="M-20 210 L360 186 M-10 320 L370 280" stroke="#C4DDF7" stroke-width="2"/>
      <rect x="90" y="190" width="70" height="58" rx="8" fill="#BFE3CE"/>
      <rect x="168" y="196" width="58" height="48" rx="8" fill="#BFE3CE"/>
      <rect x="54" y="260" width="86" height="52" rx="8" fill="#BFE3CE"/>
      <rect x="238" y="304" width="64" height="64" rx="8" fill="#BFE3CE"/>
      <path d="M80 342 C120 300 176 330 232 252" fill="none" stroke="#2563EB" stroke-width="3.5" stroke-dasharray="8 8" stroke-linecap="round"/>
      <g>
        <rect x="192" y="200" width="52" height="35" rx="7" fill="#FFFFFF"/>
        <path d="M204 218 L216 208 L228 218 Z" fill="#2563EB"/>
        <path d="M218 233 L218 250" stroke="#FFFFFF" stroke-width="4"/>
      </g>
      <circle cx="232" cy="252" r="9" fill="#2563EB" stroke="#FFFFFF" stroke-width="4"/>
      <circle cx="96" cy="314" r="10" fill="#14B8A6" stroke="#FFFFFF" stroke-width="4"/>

      <rect x="0" y="422" width="340" height="266" rx="26" fill="#FFFFFF"/>
      <rect x="18" y="440" width="122" height="90" rx="14" fill="#DCEFFF"/>
      <path d="M32 510 L78 464 L124 510 Z" fill="#0F2A4A"/>
      <rect x="60" y="486" width="36" height="24" rx="4" fill="#FFFFFF"/>
      ${T(154, 464, "2 Bed Apartment", 16, "#0F2A4A", 700)}
      ${T(154, 488, "Lekki Phase 1, Lagos", 12, "#6C8198", 500)}
      ${T(154, 520, "₦2.4M", 20, "#2563EB", 700)}
      <rect x="218" y="502" width="94" height="26" rx="13" fill="#D9F7EF"/>
      ${T(265, 519, "Verified", 12, "#0F766E", 650, "middle")}
      <rect x="24" y="554" width="292" height="48" rx="16" fill="#2563EB"/>
      ${T(170, 584, "Book inspection", 15, "#FFFFFF", 650, "middle")}
      <rect x="24" y="624" width="292" height="46" rx="16" fill="#EEF5FF"/>
      ${T(170, 653, "Message landlord", 14, "#2563EB", 600, "middle")}
      `,
    })}
    `,
  });
scenes.wise = (index) =>
  artFrame({
    bg1: "#D8F8B8",
    bg2: "#9FE870",
    halo: "#F4FFE8",
    ink: "#163300",
    index,
    content: `
    ${tag({ label: "WISE", dot: "#9FE870", bg: "#163300", color: "#FFFFFF" })}
    ${tag({ label: "FinTech · Teardown", dot: "#163300", x: 1250, y: 58, color: "#163300" })}

    <g transform="rotate(-7 448 369)">
      <rect x="236" y="246" width="456" height="286" rx="30" fill="#0F2600" opacity="0.25" filter="url(#blur20)"/>
      <rect x="220" y="226" width="456" height="286" rx="30" fill="#163300"/>
      <circle cx="596" cy="296" r="118" fill="#2A5800" opacity="0.9"/>
      <circle cx="640" cy="430" r="92" fill="#9FE870" opacity="0.16"/>
      ${T(260, 300, "WISE", 34, "#9FE870", 700, "start", 'letter-spacing="1.5"')}
      <path d="M372 270 l24 -14 l0 22 l34 -20 l0 30 l-34 20 l0 -22 l-24 14z" fill="#9FE870"/>
      <rect x="264" y="346" width="58" height="44" rx="9" fill="#F4D58D"/>
      <path d="M272 360 h42 M272 370 h42 M272 380 h42 M282 352 v32 M294 352 v32 M306 352 v32" stroke="#B18B3D" stroke-width="2"/>
      <circle cx="566" cy="414" r="23" fill="none" stroke="#9FE870" stroke-width="4" opacity="0.85"/>
      <circle cx="600" cy="414" r="23" fill="none" stroke="#9FE870" stroke-width="4" opacity="0.55"/>
      ${T(264, 458, "••••  ••••  ••••  4821", 20, "#EAF7DC", 600, "start", 'letter-spacing="2.5"')}
      ${T(264, 488, "HAMEED BELLO", 12, "#CBE8B3", 600, "start", 'letter-spacing="1.8"')}
      ${T(632, 488, "DEBIT", 12, "#9FE870", 700, "end", 'letter-spacing="1.5"')}
    </g>

    ${panel({
      id: "wise-fx",
      x: 1144,
      y: 486,
      w: 300,
      h: 186,
      rotate: 2,
      inner: `
      ${T(24, 40, "You send", 12, "#6A7F5E", 600)}
      ${T(24, 72, "$1,000.00", 25, "#163300", 700)}
      <rect x="24" y="88" width="252" height="1" fill="#E3EEDD"/>
      <circle cx="42" cy="112" r="15" fill="#9FE870"/>
      ${T(42, 117, "$", 15, "#163300", 700, "middle")}
      <path d="M56 108 h28" stroke="#B6C7AE" stroke-width="2" stroke-dasharray="3 4"/>
      <path d="M80 102 l8 6 l-8 6" fill="none" stroke="#163300" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      ${T(108, 118, "USD → NGN", 13, "#52684A", 600)}
      <circle cx="258" cy="112" r="15" fill="#163300"/>
      ${T(258, 117, "₦", 14, "#9FE870", 700, "middle")}
      ${T(24, 152, "They get", 12, "#6A7F5E", 600)}
      ${T(276, 154, "₦1,640,000", 20, "#163300", 700, "end")}
      ${T(24, 174, "No hidden fees · Arrives in minutes", 11, "#6A7F5E", 500)}
      `,
    })}

    <g>
      <circle cx="344" cy="592" r="42" fill="#163300"/>
      ${T(344, 602, "€", 28, "#9FE870", 700, "middle")}
      <circle cx="438" cy="632" r="36" fill="#FFFFFF"/>
      ${T(438, 642, "£", 26, "#163300", 700, "middle")}
      <circle cx="524" cy="594" r="30" fill="#2A5800"/>
      ${T(524, 603, "$", 22, "#9FE870", 700, "middle")}
    </g>

    ${phone({
      id: "wise-phone",
      x: 810,
      y: 80,
      w: 340,
      body: "#163300",
      screen: "#FFFFFF",
      inner: `
      ${T(24, 50, "WISE", 15, "#163300", 700, "start", 'letter-spacing="1.4"')}
      <g transform="translate(88 34) scale(0.55)"><path d="M0 0 l24 -14 l0 22 l34 -20 l0 30 l-34 20 l0 -22 l-24 14z" fill="#163300"/></g>
      <circle cx="298" cy="42" r="18" fill="#EAF7DC"/>
      ${T(298, 47, "HB", 11, "#163300", 700, "middle")}
      ${T(24, 106, "Total balance", 13, "#7A8E70", 500)}
      ${T(24, 146, "£1,250.00", 34, "#163300", 700)}
      <rect x="218" y="116" width="94" height="28" rx="14" fill="#EAF7DC"/>
      ${T(265, 135, "+1.2% this month", 10.5, "#2F6B00", 600, "middle")}
      <rect x="20" y="172" width="300" height="148" rx="22" fill="#F2F9EC"/>
      <circle cx="50" cy="206" r="16" fill="#163300"/>
      ${T(50, 211, "$", 14, "#9FE870", 700, "middle")}
      ${T(78, 204, "US Dollar", 13, "#163300", 600)}
      ${T(78, 222, "USD", 11, "#7A8E70", 500)}
      ${T(300, 212, "1,000.00", 15, "#163300", 700, "end")}
      <line x1="44" y1="238" x2="296" y2="238" stroke="#DFEBD7"/>
      <circle cx="50" cy="262" r="16" fill="#9FE870"/>
      ${T(50, 267, "₦", 14, "#163300", 700, "middle")}
      ${T(78, 260, "Nigerian Naira", 13, "#163300", 600)}
      ${T(78, 278, "NGN", 11, "#7A8E70", 500)}
      ${T(300, 268, "1,640,000", 15, "#163300", 700, "end")}
      <line x1="44" y1="294" x2="296" y2="294" stroke="#DFEBD7"/>
      <circle cx="50" cy="304" r="9" fill="#163300"/>
      <circle cx="50" cy="304" r="3" fill="#9FE870"/>
      ${T(68, 298, "Fee from 0.43 GBP", 11, "#52684A", 600)}
      <rect x="20" y="338" width="300" height="50" rx="18" fill="#163300"/>
      ${T(170, 369, "Send money", 15, "#9FE870", 700, "middle")}
      ${T(24, 430, "Recent transfers", 15, "#163300", 700)}
      <rect x="20" y="450" width="300" height="66" rx="16" fill="#FFFFFF" stroke="#E6F0DF" stroke-width="2"/>
      <circle cx="48" cy="483" r="16" fill="#EAF7DC"/>
      ${T(48, 488, "K", 13, "#163300", 700, "middle")}
      ${T(74, 478, "Kemi O.", 14, "#163300", 600)}
      ${T(74, 498, "Sent to NGN · Today", 11, "#7A8E70", 500)}
      ${T(304, 488, "-£240.00", 14, "#163300", 700, "end")}
      <rect x="20" y="526" width="300" height="66" rx="16" fill="#FFFFFF" stroke="#E6F0DF" stroke-width="2"/>
      <circle cx="48" cy="559" r="16" fill="#EAF7DC"/>
      ${T(48, 564, "T", 13, "#163300", 700, "middle")}
      ${T(74, 554, "Tobi A.", 14, "#163300", 600)}
      ${T(74, 574, "Sent to GBP · Yesterday", 11, "#7A8E70", 500)}
      ${T(304, 564, "-£86.50", 14, "#163300", 700, "end")}
      `,
    })}
    `,
  });
scenes.kindervest = (index) =>
  artFrame({
    bg1: "#FFF9E9",
    bg2: "#FFE6A8",
    halo: "#FFFFFF",
    ink: "#1D2A44",
    index,
    content: `
    ${tag({ label: "KinderVest", dot: "#4F7CFF", color: "#1D2A44" })}
    ${tag({ label: "Finance · Education", dot: "#FFB703", x: 1230, y: 58, color: "#1D2A44" })}

    ${panel({
      id: "kv-goal",
      x: 208,
      y: 150,
      w: 410,
      h: 194,
      rotate: -2,
      inner: `
      <rect x="24" y="24" width="42" height="42" rx="14" fill="#FFF1C9"/>
      ${star(45, 45, 13, "#FFB703")}
      ${T(80, 43, "My next goal", 13, "#7B8499", 600)}
      ${T(80, 70, "New bicycle", 20, "#1D2A44", 700)}
      ${T(24, 118, "$84", 34, "#4F7CFF", 700)}
      ${T(104, 118, "of $120 saved", 13, "#7B8499", 500)}
      <rect x="24" y="136" width="362" height="14" rx="7" fill="#E8EDF8"/>
      <rect x="24" y="136" width="254" height="14" rx="7" fill="#FFB703"/>
      <circle cx="278" cy="143" r="16" fill="#FFFFFF"/>
      ${star(278, 143, 10, "#FFB703")}
      ${T(24, 176, "3 more saves to unlock your badge", 12, "#7B8499", 500)}
      `,
    })}

    <g transform="rotate(16 430 540)">
      <ellipse cx="450" cy="720" rx="150" ry="26" fill="#1D2A44" opacity="0.12" filter="url(#blur20)"/>
      <path d="M356 372 C360 300 394 246 430 210 C466 246 500 300 504 372 Z" fill="#FFFFFF"/>
      <path d="M430 210 C466 246 500 300 504 372 L456 372 Z" fill="#E8EDF8" opacity="0.8"/>
      <path d="M394 224 L354 282 L384 318 L430 270 Z" fill="#FF6B6B"/>
      <path d="M466 224 L506 282 L476 318 L430 270 Z" fill="#FF6B6B"/>
      <circle cx="430" cy="370" r="39" fill="#E8EDF8" stroke="#4F7CFF" stroke-width="8"/>
      ${star(430, 370, 16, "#FFB703")}
      <path d="M370 404 L330 452 L382 456 Z" fill="#4F7CFF"/>
      <path d="M490 404 L530 452 L478 456 Z" fill="#4F7CFF"/>
      <path d="M410 446 Q430 494 450 446 Z" fill="#FF6B6B"/>
      <path d="M402 472 Q372 520 396 566 Q430 530 430 486 Z" fill="#FFB703"/>
      <path d="M458 472 Q488 520 464 566 Q430 530 430 486 Z" fill="#FFC93C"/>
      <path d="M430 486 Q430 540 438 584 Q410 552 418 508 Z" fill="#FF8C42"/>
    </g>

    <circle cx="334" cy="480" r="34" fill="#FFD166"/>
    ${star(334, 480, 17, "#FFFFFF")}
    <circle cx="612" cy="310" r="22" fill="#FF6B6B"/>
    ${star(612, 310, 10, "#FFFFFF")}
    <circle cx="598" cy="648" r="18" fill="#4F7CFF"/>
    ${star(598, 648, 8, "#FFFFFF")}
    <circle cx="238" cy="576" r="12" fill="#FFFFFF" opacity="0.9"/>

    ${panel({
      id: "kv-star",
      x: 1140,
      y: 478,
      w: 306,
      h: 146,
      rotate: 2,
      inner: `
      <circle cx="48" cy="54" r="26" fill="#FFF1C9"/>
      ${star(48, 54, 14, "#FFB703")}
      ${T(88, 48, "Earn stars", 17, "#1D2A44", 700)}
      ${T(88, 72, "for every goal you reach", 12, "#7B8499", 500)}
      <rect x="24" y="98" width="258" height="26" rx="13" fill="#F0F4FC"/>
      ${T(40, 116, "12 stars collected", 12, "#4F7CFF", 650)}
      `,
    })}

    ${phone({
      id: "kv-phone",
      x: 810,
      y: 82,
      w: 330,
      body: "#4F7CFF",
      screen: "#FFFDF7",
      inner: `
      <rect width="330" height="202" fill="#FFD166"/>
      <circle cx="286" cy="50" r="20" fill="#FFFFFF" opacity="0.55"/>
      ${T(24, 58, "KinderVest", 22, "#1D2A44", 700)}
      ${T(24, 104, "Hi, Ada!", 25, "#1D2A44", 700)}
      ${T(24, 128, "Ready to grow your savings?", 13, "#5A4A1E", 500)}
      <circle cx="290" cy="110" r="24" fill="#FF6B6B"/>
      ${T(290, 116, "A", 15, "#FFFFFF", 700, "middle")}
      <rect x="20" y="158" width="290" height="154" rx="22" fill="#FFFFFF"/>
      ${T(42, 190, "My savings", 13, "#7B8499", 600)}
      ${T(42, 231, "$120.00", 34, "#1D2A44", 700)}
      ${star(280, 206, 13, "#FFB703")}
      ${T(42, 260, "Bike goal · $84 of $120", 12, "#7B8499", 500)}
      <rect x="42" y="272" width="246" height="12" rx="6" fill="#EEF1F8"/>
      <rect x="42" y="272" width="172" height="12" rx="6" fill="#4F7CFF"/>
      <rect x="24" y="332" width="92" height="86" rx="18" fill="#EAF0FF"/>
      <circle cx="70" cy="362" r="15" fill="#4F7CFF"/>
      ${T(70, 367, "+", 20, "#FFFFFF", 700, "middle")}
      ${T(70, 398, "Save", 13, "#1D2A44", 650, "middle")}
      <rect x="124" y="332" width="92" height="86" rx="18" fill="#FFECEC"/>
      <circle cx="170" cy="362" r="15" fill="#FF6B6B"/>
      ${star(170, 362, 8, "#FFFFFF")}
      ${T(170, 398, "Learn", 13, "#1D2A44", 650, "middle")}
      <rect x="224" y="332" width="86" height="86" rx="18" fill="#EAF8EE"/>
      <circle cx="267" cy="362" r="15" fill="#2FA866"/>
      <path d="M259 366 l5 -12 l5 12 l-5 -3z" fill="#FFFFFF"/>
      ${T(267, 398, "Grow", 13, "#1D2A44", 650, "middle")}
      ${T(24, 466, "My jars", 15, "#1D2A44", 700)}
      <rect x="24" y="482" width="282" height="60" rx="16" fill="#FFFFFF" stroke="#F0E6CF" stroke-width="2"/>
      <circle cx="52" cy="512" r="16" fill="#FFF1C9"/>
      ${star(52, 512, 8, "#FFB703")}
      ${T(78, 508, "Bike fund", 14, "#1D2A44", 600)}
      ${T(78, 527, "84% complete", 11, "#7B8499", 500)}
      ${T(290, 516, "$84", 15, "#4F7CFF", 700, "end")}
      <rect x="24" y="582" width="282" height="50" rx="18" fill="#FF6B6B"/>
      ${T(165, 613, "Add to my savings", 15, "#FFFFFF", 700, "middle")}
      `,
    })}
    `,
  });
scenes["just-eat"] = (index) =>
  artFrame({
    bg1: "#FFF3E6",
    bg2: "#FFD0A6",
    halo: "#FFF8F0",
    ink: "#24160E",
    index,
    content: `
    ${tag({ label: "Just Eat Takeaway", dot: "#FFFFFF", bg: "#FF8000", color: "#FFFFFF" })}
    ${tag({ label: "FoodTech · BRD", dot: "#FF8000", x: 1280, y: 58, color: "#24160E" })}

    ${panel({
      id: "je-order",
      x: 206,
      y: 150,
      w: 410,
      h: 150,
      rotate: -2,
      inner: `
      ${T(24, 42, "Order #4821", 15, "#24160E", 700)}
      <rect x="276" y="22" width="110" height="28" rx="14" fill="#FFF0DC"/>
      ${T(331, 41, "On its way", 12, "#B45300", 650, "middle")}
      ${T(24, 76, "Arriving in 18 min", 24, "#24160E", 700)}
      <circle cx="36" cy="112" r="10" fill="#FF8000"/>
      <circle cx="108" cy="112" r="10" fill="#FF8000"/>
      <circle cx="180" cy="112" r="10" fill="#FFD1A6"/>
      <circle cx="252" cy="112" r="10" fill="#FFE5CC"/>
      <line x1="46" y1="112" x2="98" y2="112" stroke="#FF8000" stroke-width="4"/>
      <line x1="118" y1="112" x2="170" y2="112" stroke="#FFD1A6" stroke-width="4"/>
      <line x1="190" y1="112" x2="242" y2="112" stroke="#FFE5CC" stroke-width="4"/>
      ${T(330, 117, "Bella Napoli", 12, "#8B6B55", 600, "middle")}
      `,
    })}

    <g>
      <ellipse cx="454" cy="706" rx="236" ry="30" fill="#24160E" opacity="0.15" filter="url(#blur20)"/>
      <path d="M278 416 Q306 322 364 388" fill="none" stroke="#FF8000" stroke-width="20" stroke-linecap="round"/>
      <path d="M364 416 Q408 322 464 388" fill="none" stroke="#E56B00" stroke-width="20" stroke-linecap="round"/>
      <rect x="236" y="388" width="270" height="310" rx="24" fill="#FF8000"/>
      <rect x="236" y="388" width="270" height="56" rx="24" fill="#FF9933"/>
      ${T(371, 500, "Just", 40, "#FFFFFF", 700, "middle", 'letter-spacing="-1"')}
      ${T(371, 548, "Eat", 40, "#FFFFFF", 700, "middle", 'letter-spacing="-1"')}
      <path d="M302 586 q69 42 138 0" fill="none" stroke="#FFD9B3" stroke-width="6" stroke-linecap="round"/>
      <circle cx="371" cy="638" r="9" fill="#FFFFFF" opacity="0.75"/>

      <g transform="translate(566 600)">
        <circle r="122" fill="#F2C14E"/>
        <circle r="104" fill="#FFD166"/>
        <circle r="88" fill="#FFE08A"/>
        <circle cx="-32" cy="-24" r="18" fill="#D94B32"/>
        <circle cx="32" cy="-38" r="16" fill="#D94B32"/>
        <circle cx="44" cy="22" r="17" fill="#D94B32"/>
        <circle cx="-6" cy="44" r="15" fill="#D94B32"/>
        <circle cx="-54" cy="32" r="14" fill="#D94B32"/>
        <circle cx="8" cy="-4" r="12" fill="#D94B32"/>
        <path d="M-10 -46 q8 -10 18 -2 q8 10 -4 16 q-14 -3 -14 -14z" fill="#3BA55D"/>
        <path d="M52 -10 q12 -4 16 8 q-6 12 -18 4 q-4 -8 2 -12z" fill="#3BA55D"/>
        <path d="M-34 62 q8 -8 16 -1 q7 7 -3 13 q-12 0 -13 -12z" fill="#3BA55D"/>
        <line x1="6" y1="-90" x2="6" y2="90" stroke="#F2C14E" stroke-width="3" opacity="0.5"/>
        <line x1="-90" y1="4" x2="90" y2="4" stroke="#F2C14E" stroke-width="3" opacity="0.5"/>
      </g>
    </g>

    <g>
      <circle cx="720" cy="258" r="42" fill="#FFFFFF"/>
      <circle cx="720" cy="258" r="32" fill="#FFF0DC"/>
      <path d="M704 258 h32 M720 242 v32" stroke="#FF8000" stroke-width="4" stroke-linecap="round"/>
    </g>

    ${phone({
      id: "je-phone",
      x: 810,
      y: 80,
      w: 340,
      body: "#FF8000",
      screen: "#FFFFFF",
      inner: `
      <rect width="340" height="156" fill="#FF8000"/>
      ${T(24, 64, "Just Eat", 25, "#FFFFFF", 700)}
      ${T(24, 92, "Takeaway", 13, "#FFE6CC", 500)}
      <circle cx="294" cy="64" r="20" fill="#FFFFFF" opacity="0.2"/>
      <path d="M288 56 q6 8 12 0 M285 66 h18" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <rect x="20" y="108" width="300" height="40" rx="20" fill="#FFFFFF"/>
      <circle cx="44" cy="128" r="6" fill="none" stroke="#B08A6E" stroke-width="2.5"/>
      <line x1="48" y1="132" x2="53" y2="137" stroke="#B08A6E" stroke-width="2.5" stroke-linecap="round"/>
      ${T(64, 133, "Pizza near you", 13, "#9A7B64", 500)}

      <rect x="0" y="156" width="340" height="300" fill="#FFF4E8"/>
      <path d="M-10 230 L350 210 M-10 330 L350 300 M84 150 L122 456 M250 150 L280 456" stroke="#FFFFFF" stroke-width="16"/>
      <path d="M-10 230 L350 210 M-10 330 L350 300" stroke="#F5E3D2" stroke-width="2"/>
      <rect x="48" y="236" width="72" height="48" rx="8" fill="#FCE3CC"/>
      <rect x="236" y="226" width="64" height="62" rx="8" fill="#FCE3CC"/>
      <rect x="32" y="344" width="78" height="54" rx="8" fill="#FCE3CC"/>
      <rect x="214" y="356" width="76" height="52" rx="8" fill="#FCE3CC"/>
      <path d="M76 392 C120 350 158 374 190 316 C214 274 246 270 270 252" fill="none" stroke="#FF8000" stroke-width="4" stroke-dasharray="9 8" stroke-linecap="round"/>
      <circle cx="76" cy="392" r="9" fill="#FFFFFF" stroke="#FF8000" stroke-width="4"/>
      <g transform="translate(222 292)">
        <circle r="20" fill="#FF8000"/>
        <path d="M-8 4 l9 -11 l7 11 M-7 8 h14 M-9 -2 h18" stroke="#FFFFFF" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <rect x="236" y="184" width="82" height="30" rx="15" fill="#24160E"/>
      ${T(277, 204, "18 min", 13, "#FFFFFF", 700, "middle")}

      <rect x="0" y="428" width="340" height="264" rx="26" fill="#FFFFFF"/>
      <rect x="24" y="452" width="74" height="74" rx="16" fill="#FFF0DC"/>
      <circle cx="61" cy="489" r="24" fill="#FFD166"/>
      <circle cx="51" cy="480" r="5" fill="#D94B32"/>
      <circle cx="70" cy="486" r="5" fill="#D94B32"/>
      <circle cx="60" cy="501" r="5" fill="#D94B32"/>
      ${T(114, 478, "Bella Napoli", 18, "#24160E", 700)}
      ${T(114, 502, "Italian · Pizza · 25 min", 12, "#8B6B55", 500)}
      ${T(114, 526, "4.8", 13, "#24160E", 700)}
      ${star(150, 521, 8, "#FF8000")}
      ${T(164, 526, "(2k+)", 12, "#8B6B55", 500)}
      <line x1="24" y1="552" x2="316" y2="552" stroke="#F5E8DD"/>
      ${T(24, 580, "Order #4821 · 2 items", 12, "#8B6B55", 600)}
      ${T(316, 580, "€24.50", 14, "#24160E", 700, "end")}
      <rect x="24" y="600" width="292" height="48" rx="16" fill="#24160E"/>
      ${T(170, 630, "Track order", 15, "#FFFFFF", 700, "middle")}
      `,
    })}
    `,
  });
scenes.piggyvest = (index) =>
  artFrame({
    bg1: "#F4EEFF",
    bg2: "#DCC9FF",
    halo: "#FFFFFF",
    ink: "#2B1458",
    index,
    content: `
    ${tag({ label: "PiggyVest", dot: "#35D07F", bg: "#4C1F8C", color: "#FFFFFF" })}
    ${tag({ label: "Savings · FinTech", dot: "#4C1F8C", x: 1250, y: 58, color: "#2B1458" })}

    ${panel({
      id: "pv-safe",
      x: 210,
      y: 150,
      w: 410,
      h: 194,
      rotate: -2,
      inner: `
      ${T(24, 42, "Safelock", 14, "#7D6BA0", 600)}
      <rect x="286" y="20" width="100" height="28" rx="14" fill="#EDE4FF"/>
      ${T(336, 39, "18% p.a.", 12, "#4C1F8C", 700, "middle")}
      ${T(24, 92, "₦485,000", 38, "#2B1458", 700)}
      ${T(24, 122, "Locked for 90 days · Matures 12 Sep", 12, "#7D6BA0", 500)}
      <path d="M24 162 l38 -8 l34 4 l40 -18 l38 8 l42 -26 l40 6 l42 -22 l38 4" fill="none" stroke="#35D07F" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="366" cy="128" r="7" fill="#35D07F"/>
      ${T(24, 178, "Interest earned this cycle", 11, "#7D6BA0", 500)}
      ${T(386, 178, "+₦8,420", 12, "#159957", 700, "end")}
      `,
    })}

    <g>
      <ellipse cx="438" cy="704" rx="206" ry="30" fill="#2B1458" opacity="0.15" filter="url(#blur20)"/>
      <path d="M278 556 q-34 -20 -26 -54 q30 6 42 34" fill="none" stroke="#E993D3" stroke-width="12" stroke-linecap="round"/>
      <rect x="332" y="650" width="54" height="48" rx="20" fill="#E993D3"/>
      <rect x="492" y="650" width="54" height="48" rx="20" fill="#E993D3"/>
      <ellipse cx="438" cy="574" rx="160" ry="112" fill="#F4B8E4"/>
      <path d="M438 462 q42 -26 86 4 l-28 48 q-28 -26 -58 2z" fill="#E993D3"/>
      <path d="M356 478 q-24 -40 8 -62 l36 58z" fill="#F4B8E4" stroke="#E993D3" stroke-width="6" stroke-linejoin="round"/>
      <ellipse cx="594" cy="570" rx="48" ry="38" fill="#F9D5EE"/>
      <circle cx="580" cy="568" r="5" fill="#C76AB0"/>
      <circle cx="608" cy="568" r="5" fill="#C76AB0"/>
      <circle cx="514" cy="542" r="7" fill="#2B1458"/>
      <path d="M520 518 q12 -8 24 0" fill="none" stroke="#C76AB0" stroke-width="4" stroke-linecap="round"/>
      <rect x="398" y="450" width="76" height="12" rx="6" fill="#C76AB0"/>
      <circle cx="512" cy="386" r="36" fill="#FFC83D"/>
      <circle cx="512" cy="386" r="27" fill="none" stroke="#D99E14" stroke-width="3"/>
      ${T(512, 395, "₦", 27, "#8A5A00", 700, "middle")}
      <circle cx="566" cy="368" r="15" fill="#FFC83D" opacity="0.9"/>
      <circle cx="616" cy="398" r="10" fill="#35D07F"/>
      <circle cx="316" cy="416" r="13" fill="#FFFFFF" opacity="0.8"/>
    </g>

    ${panel({
      id: "pv-auto",
      x: 1148,
      y: 514,
      w: 292,
      h: 132,
      rotate: 2,
      inner: `
      <circle cx="46" cy="50" r="22" fill="#E3F8EC"/>
      ${check(46, 50, 12, "#35D07F")}
      ${T(82, 44, "Auto-save active", 15, "#2B1458", 650)}
      ${T(82, 66, "₦25,000 every Friday", 12, "#7D6BA0", 500)}
      ${T(24, 108, "Next transfer · Fri 09:00", 12, "#4C1F8C", 600)}
      `,
    })}

    ${phone({
      id: "pv-phone",
      x: 820,
      y: 82,
      w: 340,
      body: "#4C1F8C",
      screen: "#FAF8FF",
      inner: `
      <rect width="340" height="166" fill="#4C1F8C"/>
      <circle cx="304" cy="68" r="34" fill="#FFFFFF" opacity="0.1"/>
      <path d="M294 78 q10 -22 26 -6 q-4 18 -26 6z" fill="#F4B8E4"/>
      ${T(24, 60, "PiggyVest", 23, "#FFFFFF", 700)}
      ${T(24, 92, "Total savings", 12, "#D9C9FF", 500)}
      ${T(24, 134, "₦485,000", 32, "#FFFFFF", 700)}
      <circle cx="298" cy="112" r="20" fill="#35D07F"/>
      ${T(298, 118, "+", 21, "#FFFFFF", 700, "middle")}

      <rect x="20" y="148" width="300" height="94" rx="20" fill="#FFFFFF"/>
      ${T(40, 180, "Safelock", 15, "#2B1458", 700)}
      <rect x="230" y="160" width="70" height="26" rx="13" fill="#EDE4FF"/>
      ${T(265, 177, "18% p.a.", 11, "#4C1F8C", 700, "middle")}
      ${T(40, 212, "₦300,000 locked", 13, "#7D6BA0", 500)}
      ${T(300, 212, "12 Sep", 13, "#2B1458", 700, "end")}
      <rect x="40" y="222" width="260" height="8" rx="4" fill="#F0EAFB"/>
      <rect x="40" y="222" width="182" height="8" rx="4" fill="#4C1F8C"/>

      <rect x="20" y="260" width="144" height="86" rx="18" fill="#FFFFFF"/>
      <circle cx="54" cy="294" r="16" fill="#E3F8EC"/>
      ${T(54, 299, "₦", 14, "#159957", 700, "middle")}
      ${T(40, 330, "Save", 13, "#2B1458", 650)}
      <rect x="176" y="260" width="144" height="86" rx="18" fill="#FFFFFF"/>
      <circle cx="210" cy="294" r="16" fill="#FFF4D6"/>
      <path d="M202 294 h16 M210 286 v16" stroke="#D99E14" stroke-width="3" stroke-linecap="round"/>
      ${T(196, 330, "Invest", 13, "#2B1458", 650)}

      ${T(24, 388, "Recent activity", 15, "#2B1458", 700)}
      <rect x="20" y="406" width="300" height="62" rx="16" fill="#FFFFFF"/>
      <circle cx="50" cy="437" r="16" fill="#EDE4FF"/>
      ${T(50, 442, "+", 16, "#4C1F8C", 700, "middle")}
      ${T(78, 432, "Auto-save", 14, "#2B1458", 600)}
      ${T(78, 452, "Friday transfer", 11, "#7D6BA0", 500)}
      ${T(302, 442, "+₦25,000", 14, "#159957", 700, "end")}
      <rect x="20" y="478" width="300" height="62" rx="16" fill="#FFFFFF"/>
      <circle cx="50" cy="509" r="16" fill="#FFF4D6"/>
      ${T(50, 514, "₦", 13, "#D99E14", 700, "middle")}
      ${T(78, 504, "Interest", 14, "#2B1458", 600)}
      ${T(78, 524, "Safelock payout", 11, "#7D6BA0", 500)}
      ${T(302, 514, "+₦8,420", 14, "#159957", 700, "end")}
      <rect x="24" y="584" width="292" height="50" rx="18" fill="#4C1F8C"/>
      ${T(170, 615, "Save money", 15, "#FFFFFF", 700, "middle")}
      `,
    })}
    `,
  });
scenes.whatsapp = (index) =>
  artFrame({
    bg1: "#E8FBF0",
    bg2: "#C4F2D7",
    halo: "#FFFFFF",
    ink: "#0B3B2B",
    index,
    content: `
    ${tag({ label: "WhatsApp", dot: "#25D366", bg: "#075E54", color: "#FFFFFF" })}
    ${tag({ label: "Messaging · Teardown", dot: "#25D366", x: 1210, y: 58, color: "#0B3B2B" })}

    <circle cx="420" cy="470" r="250" fill="#25D366" opacity="0.09"/>
    <circle cx="420" cy="470" r="190" fill="#25D366" opacity="0.09"/>

    <g>
      <circle cx="248" cy="292" r="34" fill="#0B3B2B"/>
      ${T(248, 301, "DT", 16, "#FFFFFF", 700, "middle")}
      <rect x="292" y="250" width="366" height="86" rx="22" fill="#020617" opacity="0.14" filter="url(#blur20)"/>
      <rect x="292" y="240" width="366" height="86" rx="22" fill="#FFFFFF"/>
      <path d="M292 304 l-18 18 l4 -30z" fill="#FFFFFF"/>
      ${T(316, 274, "Can you share the latest PRD?", 16, "#0B3B2B", 550)}
      ${T(316, 300, "Before the 3pm review?", 16, "#0B3B2B", 550)}
      ${T(636, 306, "10:38", 10, "#8AA69A", 500, "end")}

      <circle cx="684" cy="386" r="20" fill="#25D366"/>
      ${T(684, 391, "HB", 10, "#FFFFFF", 700, "middle")}
      <rect x="286" y="342" width="366" height="78" rx="22" fill="#020617" opacity="0.14" filter="url(#blur20)"/>
      <rect x="294" y="334" width="352" height="78" rx="22" fill="#DCF8C6"/>
      <path d="M646 392 l20 16 l-2 -26z" fill="#DCF8C6"/>
      ${T(318, 368, "Just uploaded it. Take a look!", 16, "#0B3B2B", 550)}
      ${T(318, 392, "Voice note · 0:14", 12, "#4F7A68", 500)}
      ${T(616, 398, "10:40", 10, "#6E9A88", 500, "end")}
      ${ticks(632, 388, "#53BDEB")}

      <rect x="290" y="464" width="286" height="58" rx="29" fill="#FFFFFF"/>
      <circle cx="324" cy="493" r="18" fill="#075E54"/>
      <rect x="317" y="489" width="14" height="10" rx="2" fill="none" stroke="#FFFFFF" stroke-width="2"/>
      ${T(356, 499, "Messages are end-to-end encrypted", 13, "#0B3B2B", 600)}
    </g>

    <g>
      <circle cx="1250" cy="598" r="58" fill="#25D366"/>
      <circle cx="1250" cy="598" r="44" fill="#FFFFFF"/>
      <rect x="1228" y="583" width="44" height="32" rx="11" fill="none" stroke="#075E54" stroke-width="4"/>
      <path d="M1228 598 l-9 9 l0 -20z" fill="#075E54"/>
      <circle cx="1244" cy="599" r="3.5" fill="#075E54"/>
      <circle cx="1260" cy="599" r="3.5" fill="#075E54"/>
    </g>

    ${phone({
      id: "wa-phone",
      x: 810,
      y: 78,
      w: 350,
      body: "#0B141A",
      screen: "#ECE5DD",
      inner: `
      <rect width="350" height="140" fill="#075E54"/>
      ${T(28, 43, "9:41", 11, "#CFE9E2", 600)}
      <path d="M286 36 h26 v14 h-26z M312 40 l8 -4 v14 l-8 -4z" fill="#CFE9E2"/>
      <circle cx="62" cy="86" r="22" fill="#F2C6A0"/>
      ${T(62, 91, "DT", 12, "#5C3A22", 700, "middle")}
      ${T(96, 82, "Design Team", 17, "#FFFFFF", 600)}
      ${T(96, 102, "online", 11, "#C7E8DF", 500)}
      <circle cx="286" cy="86" r="6" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="286" cy="100" r="6" fill="#FFFFFF" opacity="0.9"/>
      <circle cx="286" cy="114" r="6" fill="#FFFFFF" opacity="0.9"/>

      <rect x="16" y="170" width="70" height="26" rx="13" fill="#FFFFFF" opacity="0.9"/>
      ${T(51, 187, "TODAY", 10, "#7A8F87", 600, "middle", 'letter-spacing="1"')}

      <rect x="16" y="218" width="236" height="64" rx="14" fill="#FFFFFF"/>
      <path d="M16 236 l-12 8 l4 -18z" fill="#FFFFFF"/>
      ${T(30, 244, "Can you share the", 13.5, "#111B21", 500)}
      ${T(30, 262, "latest PRD?", 13.5, "#111B21", 500)}
      ${T(206, 275, "10:38", 9.5, "#8B9D96", 500)}

      <rect x="88" y="302" width="246" height="66" rx="14" fill="#DCF8C6"/>
      <path d="M334 320 l12 10 l-4 -22z" fill="#DCF8C6"/>
      ${T(104, 329, "Just uploaded it.", 13.5, "#111B21", 500)}
      ${T(104, 347, "Take a look, thanks!", 13.5, "#111B21", 500)}
      ${T(276, 359, "10:40", 9.5, "#6B8E7B", 500, "end")}
      ${ticks(300, 349)}

      <rect x="16" y="388" width="228" height="60" rx="14" fill="#FFFFFF"/>
      <path d="M16 406 l-12 8 l4 -18z" fill="#FFFFFF"/>
      <circle cx="42" cy="418" r="15" fill="#075E54"/>
      <path d="M38 412 l10 6 l-10 6z" fill="#FFFFFF"/>
      <g stroke="#5E8578" stroke-width="2.5" stroke-linecap="round">
        <line x1="66" y1="424" x2="66" y2="416"/>
        <line x1="74" y1="424" x2="74" y2="410"/>
        <line x1="82" y1="424" x2="82" y2="418"/>
        <line x1="90" y1="424" x2="90" y2="412"/>
        <line x1="98" y1="424" x2="98" y2="416"/>
        <line x1="106" y1="424" x2="106" y2="410"/>
        <line x1="114" y1="424" x2="114" y2="418"/>
        <line x1="122" y1="424" x2="122" y2="412"/>
        <line x1="130" y1="424" x2="130" y2="416"/>
        <line x1="138" y1="424" x2="138" y2="412"/>
        <line x1="146" y1="424" x2="146" y2="420"/>
      </g>
      ${T(210, 423, "0:14", 10, "#8B9D96", 500, "end")}

      <rect x="132" y="468" width="200" height="52" rx="14" fill="#DCF8C6"/>
      <path d="M332 484 l12 10 l-4 -22z" fill="#DCF8C6"/>
      ${T(148, 490, "Perfect, thanks!", 13.5, "#111B21", 500)}
      ${T(230, 512, "10:41", 9.5, "#6B8E7B", 500)}
      ${ticks(256, 501)}

      <rect x="16" y="540" width="190" height="50" rx="14" fill="#FFFFFF"/>
      <path d="M16 556 l-12 8 l4 -18z" fill="#FFFFFF"/>
      ${T(30, 570, "See you at 3pm", 13.5, "#111B21", 500)}
      ${T(160, 580, "10:41", 9.5, "#8B9D96", 500, "end")}

      <circle cx="334" cy="572" r="18" fill="#25D366"/>
      <path d="M334 564 l7 8 l-7 8 M327 572 h14" fill="none" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>

      <rect x="16" y="634" width="280" height="44" rx="22" fill="#FFFFFF"/>
      ${T(38, 661, "Message", 13, "#8B9D96", 500)}
      <circle cx="326" cy="656" r="20" fill="#25D366"/>
      <path d="M318 656 l16 -8 l-5 16 l-4 -6z" fill="#FFFFFF"/>

      <rect x="150" y="682" width="120" height="5" rx="2.5" fill="#111B21" opacity="0.35"/>
      `,
    })}
    `,
  });
scenes["n26-vault"] = (index) =>
  artFrame({
    bg1: "#E8FBF7",
    bg2: "#B9EAE1",
    halo: "#FFFFFF",
    ink: "#0B2B2B",
    index,
    content: `
    ${tag({ label: "N26", dot: "#2DD4BF", bg: "#0B2324", color: "#FFFFFF" })}
    ${tag({ label: "Fixed-term saving", dot: "#2DD4BF", x: 1288, y: 58, color: "#0B2B2B" })}

    ${panel({
      id: "n26-card",
      x: 214,
      y: 148,
      w: 420,
      h: 204,
      rotate: -2,
      inner: `
      <circle cx="44" cy="46" r="22" fill="#D9F7F1"/>
      <path d="M35 46 l6 6 l12 -14" fill="none" stroke="#1B9C8B" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      ${T(80, 42, "N26 Vault", 18, "#0B2B2B", 700)}
      ${T(80, 65, "Fixed-term savings", 12, "#6F8F8A", 500)}
      <rect x="296" y="24" width="98" height="30" rx="15" fill="#D9F7F1"/>
      ${T(345, 44, "Active", 12, "#117A6D", 700, "middle")}
      ${T(24, 110, "Total saved", 12, "#6F8F8A", 500)}
      ${T(24, 154, "€12,480.50", 38, "#0B2B2B", 700)}
      <rect x="24" y="170" width="372" height="8" rx="4" fill="#E5F4F0"/>
      <rect x="24" y="170" width="276" height="8" rx="4" fill="#1B9C8B"/>
      ${T(24, 194, "Next maturity · 14 Nov", 11, "#6F8F8A", 500)}
      ${T(396, 194, "+4.2% APY", 11, "#117A6D", 700, "end")}
      `,
    })}

    <g>
      <ellipse cx="502" cy="704" rx="182" ry="28" fill="#0B2B2B" opacity="0.18" filter="url(#blur20)"/>
      <circle cx="338" cy="624" r="38" fill="#F4C95D"/>
      <circle cx="338" cy="624" r="28" fill="none" stroke="#CF9F2C" stroke-width="3"/>
      ${T(338, 634, "€", 28, "#8C6410", 700, "middle")}
      <circle cx="394" cy="654" r="32" fill="#E8B53D"/>
      ${T(394, 663, "€", 24, "#7D5508", 700, "middle")}
      <g transform="rotate(-2 512 544)">
        <rect x="366" y="430" width="296" height="270" rx="28" fill="#0E3B3B"/>
        <rect x="382" y="446" width="264" height="238" rx="20" fill="#155452"/>
        <rect x="400" y="464" width="228" height="202" rx="14" fill="#0E3B3B"/>
        <circle cx="514" cy="566" r="76" fill="#155452" stroke="#2DD4BF" stroke-width="5"/>
        <circle cx="514" cy="566" r="54" fill="#0B2B2B" stroke="#2DD4BF" stroke-width="3"/>
        <g stroke="#2DD4BF" stroke-width="4" stroke-linecap="round">
          <line x1="514" y1="500" x2="514" y2="516"/>
          <line x1="514" y1="616" x2="514" y2="632"/>
          <line x1="448" y1="566" x2="464" y2="566"/>
          <line x1="564" y1="566" x2="580" y2="566"/>
          <line x1="468" y1="520" x2="480" y2="532"/>
          <line x1="548" y1="600" x2="560" y2="612"/>
          <line x1="560" y1="520" x2="548" y2="532"/>
          <line x1="480" y1="600" x2="468" y2="612"/>
        </g>
        <circle cx="514" cy="566" r="28" fill="#2DD4BF"/>
        <circle cx="514" cy="566" r="12" fill="#0B2B2B"/>
        <rect x="628" y="520" width="16" height="90" rx="8" fill="#2DD4BF"/>
        <circle cx="620" cy="486" r="10" fill="#2DD4BF"/>
        <circle cx="620" cy="644" r="10" fill="#2DD4BF"/>
      </g>
    </g>

    ${panel({
      id: "n26-growth",
      x: 1148,
      y: 510,
      w: 292,
      h: 136,
      rotate: 2,
      inner: `
      ${T(24, 42, "Interest earned", 13, "#6F8F8A", 600)}
      ${T(24, 88, "+€84.20", 30, "#0B2B2B", 700)}
      <path d="M180 92 l18 -16 l16 8 l24 -28 l20 6" fill="none" stroke="#1B9C8B" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="258" cy="62" r="6" fill="#1B9C8B"/>
      ${T(24, 118, "Paid monthly into your Vault", 11, "#6F8F8A", 500)}
      `,
    })}

    ${phone({
      id: "n26-phone",
      x: 812,
      y: 80,
      w: 340,
      body: "#0B2324",
      screen: "#0D2B2E",
      inner: `
      <rect width="340" height="690" fill="#0D2B2E"/>
      ${T(24, 62, "N26", 25, "#FFFFFF", 700, "start", 'letter-spacing="-0.5"')}
      <circle cx="296" cy="54" r="20" fill="#175B56"/>
      ${T(296, 59, "HB", 11, "#D9F7F1", 700, "middle")}
      ${T(24, 118, "Vaults", 27, "#FFFFFF", 700)}
      ${T(316, 118, "See all", 13, "#6FE0D0", 600, "end")}
      <rect x="20" y="142" width="300" height="126" rx="22" fill="#14544F"/>
      <circle cx="268" cy="176" r="58" fill="#2DD4BF" opacity="0.1"/>
      ${T(40, 174, "Total in Vaults", 13, "#A9D9D2", 500)}
      ${T(40, 212, "€12,480.50", 31, "#FFFFFF", 700)}
      <rect x="40" y="228" width="82" height="24" rx="12" fill="#1F7A70"/>
      ${T(81, 244, "+4.2% APY", 11, "#B8FFF3", 700, "middle")}

      <rect x="20" y="284" width="300" height="78" rx="18" fill="#123F42"/>
      ${T(38, 314, "Italy trip", 14, "#FFFFFF", 650)}
      ${T(302, 314, "€2,400", 14, "#FFFFFF", 700, "end")}
      ${T(38, 336, "84% funded · 46 days left", 11, "#8BB8B4", 500)}
      <rect x="38" y="346" width="264" height="7" rx="3.5" fill="#1D5558"/>
      <rect x="38" y="346" width="222" height="7" rx="3.5" fill="#2DD4BF"/>

      <rect x="20" y="374" width="300" height="78" rx="18" fill="#123F42"/>
      ${T(38, 404, "Emergency fund", 14, "#FFFFFF", 650)}
      ${T(302, 404, "€8,000", 14, "#FFFFFF", 700, "end")}
      ${T(38, 426, "100% funded · Matures 14 Nov", 11, "#8BB8B4", 500)}
      <rect x="38" y="436" width="264" height="7" rx="3.5" fill="#1D5558"/>
      <rect x="38" y="436" width="264" height="7" rx="3.5" fill="#2DD4BF"/>

      <rect x="20" y="464" width="300" height="78" rx="18" fill="#123F42"/>
      ${T(38, 494, "New bike", 14, "#FFFFFF", 650)}
      ${T(302, 494, "€2,080", 14, "#FFFFFF", 700, "end")}
      ${T(38, 516, "42% funded · Open vault", 11, "#8BB8B4", 500)}
      <rect x="38" y="526" width="264" height="7" rx="3.5" fill="#1D5558"/>
      <rect x="38" y="526" width="110" height="7" rx="3.5" fill="#2DD4BF"/>

      <rect x="24" y="574" width="292" height="50" rx="17" fill="#2DD4BF"/>
      ${T(170, 605, "Create new Vault", 15, "#062624", 700, "middle")}
      ${T(170, 652, "Protected by N26 security", 11, "#7FA7A3", 500, "middle")}
      `,
    })}
    `,
  });
scenes["vr-bank"] = (index) =>
  artFrame({
    bg1: "#EEF4FF",
    bg2: "#C8DBFA",
    halo: "#FFFFFF",
    ink: "#0B2447",
    index,
    content: `
    ${tag({ label: "VR Bank", dot: "#FF6B35", bg: "#0057B8", color: "#FFFFFF" })}
    ${tag({ label: "UX/UI · FinTech", dot: "#0057B8", x: 1290, y: 58, color: "#0B2447" })}

    ${panel({
      id: "vr-adopt",
      x: 212,
      y: 148,
      w: 416,
      h: 166,
      rotate: -2,
      inner: `
      ${T(26, 42, "Millennial adoption", 13, "#657C9E", 600, "start", 'letter-spacing="0.4"')}
      ${T(26, 98, "3x", 50, "#0057B8", 700)}
      ${T(112, 82, "after app", 15, "#0B2447", 600)}
      ${T(112, 102, "transformation", 15, "#0B2447", 600)}
      <rect x="286" y="58" width="22" height="62" rx="6" fill="#BFD6F6"/>
      <rect x="318" y="42" width="22" height="78" rx="6" fill="#6FA5EA"/>
      <rect x="350" y="24" width="22" height="96" rx="6" fill="#0057B8"/>
      <path d="M292 54 q42 -34 86 -36" fill="none" stroke="#FF6B35" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="378" cy="18" r="6" fill="#FF6B35"/>
      ${T(26, 138, "Mobile-first onboarding · simpler navigation", 12, "#657C9E", 500)}
      `,
    })}

    <g transform="rotate(-7 452 548)">
      <rect x="238" y="464" width="438" height="264" rx="28" fill="#062A5A" opacity="0.25" filter="url(#blur20)"/>
      <rect x="220" y="438" width="438" height="264" rx="28" fill="#0057B8"/>
      <circle cx="592" cy="500" r="124" fill="#1C6FD1"/>
      <circle cx="650" cy="626" r="98" fill="#FF6B35" opacity="0.9"/>
      <circle cx="256" cy="644" r="70" fill="#0B77D9" opacity="0.55"/>
      ${T(252, 494, "VR", 34, "#FFFFFF", 700)}
      ${T(304, 494, "Bank", 25, "#BFD9FF", 600)}
      <rect x="252" y="546" width="64" height="48" rx="10" fill="#F4D58D"/>
      <path d="M260 562 h48 M260 572 h48 M260 582 h48 M272 554 v32 M284 554 v32 M296 554 v32" stroke="#B18B3D" stroke-width="2"/>
      <path d="M590 580 q12 10 24 0 M600 596 q12 10 24 0 M610 612 q12 10 24 0" fill="none" stroke="#FFD4C2" stroke-width="4" stroke-linecap="round"/>
      ${T(252, 650, "••••  ••••  ••••  4821", 21, "#FFFFFF", 600, "start", 'letter-spacing="2.4"')}
      ${T(252, 678, "ANNA MÜLLER", 12, "#C7DEFF", 600, "start", 'letter-spacing="1.6"')}
      <circle cx="584" cy="678" r="14" fill="#FF6B35" opacity="0.9"/>
      <circle cx="608" cy="678" r="14" fill="#F4D58D" opacity="0.88"/>
    </g>

    ${panel({
      id: "vr-mobile",
      x: 1136,
      y: 520,
      w: 304,
      h: 132,
      rotate: 2,
      inner: `
      <circle cx="44" cy="48" r="22" fill="#E8F1FF"/>
      <rect x="36" y="37" width="16" height="22" rx="4" fill="none" stroke="#0057B8" stroke-width="2.5"/>
      ${T(80, 42, "Mobile-first", 15, "#0B2447", 650)}
      ${T(80, 64, "Faster everyday banking", 12, "#657C9E", 500)}
      <rect x="24" y="88" width="256" height="26" rx="13" fill="#EAF3FF"/>
      ${T(38, 106, "Onboarding completed in under 5 min", 11, "#0057B8", 600)}
      `,
    })}

    ${phone({
      id: "vr-phone",
      x: 812,
      y: 80,
      w: 340,
      body: "#0057B8",
      screen: "#FFFFFF",
      inner: `
      <rect width="340" height="180" fill="#0057B8"/>
      <circle cx="300" cy="62" r="26" fill="#FFFFFF" opacity="0.14"/>
      ${T(300, 70, "VR", 17, "#FFFFFF", 700, "middle")}
      ${T(24, 62, "VR Bank", 23, "#FFFFFF", 700)}
      ${T(24, 116, "Guten Tag, Anna", 18, "#D9E8FF", 600)}
      <rect x="20" y="136" width="300" height="120" rx="20" fill="#FFFFFF"/>
      ${T(40, 168, "Mein Konto", 13, "#657C9E", 500)}
      ${T(40, 208, "€4.820,35", 31, "#0B2447", 700)}
      <rect x="232" y="154" width="70" height="26" rx="13" fill="#FFF0E8"/>
      ${T(267, 171, "+12%", 12, "#C64A1B", 700, "middle")}
      <rect x="24" y="278" width="92" height="82" rx="18" fill="#F2F7FF"/>
      <circle cx="70" cy="306" r="15" fill="#0057B8"/>
      <path d="M62 306 h16 M70 298 v16" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round"/>
      ${T(70, 342, "Überweisen", 11, "#0B2447", 600, "middle")}
      <rect x="124" y="278" width="92" height="82" rx="18" fill="#FFF4EE"/>
      <circle cx="170" cy="306" r="15" fill="#FF6B35"/>
      <path d="M163 311 l7 -12 l7 12z" fill="#FFFFFF"/>
      ${T(170, 342, "Sparen", 11, "#0B2447", 600, "middle")}
      <rect x="224" y="278" width="92" height="82" rx="18" fill="#F2F7FF"/>
      <circle cx="270" cy="306" r="15" fill="#0B77D9"/>
      <rect x="262" y="299" width="16" height="12" rx="3" fill="none" stroke="#FFFFFF" stroke-width="2"/>
      ${T(270, 342, "Karte", 11, "#0B2447", 600, "middle")}

      <rect x="20" y="380" width="300" height="130" rx="18" fill="#F7FAFE"/>
      ${T(38, 412, "Ausgaben", 14, "#0B2447", 700)}
      ${T(300, 412, "Juni", 12, "#657C9E", 500, "end")}
      <rect x="44" y="454" width="20" height="38" rx="5" fill="#BFD6F6"/>
      <rect x="80" y="432" width="20" height="60" rx="5" fill="#6FA5EA"/>
      <rect x="116" y="444" width="20" height="48" rx="5" fill="#0057B8"/>
      <rect x="152" y="424" width="20" height="68" rx="5" fill="#0057B8"/>
      <rect x="188" y="438" width="20" height="54" rx="5" fill="#6FA5EA"/>
      <rect x="224" y="414" width="20" height="78" rx="5" fill="#FF6B35"/>
      <rect x="260" y="446" width="20" height="46" rx="5" fill="#BFD6F6"/>

      ${T(24, 548, "Letzte Buchungen", 15, "#0B2447", 700)}
      <rect x="20" y="566" width="300" height="56" rx="16" fill="#F7FAFE"/>
      <circle cx="50" cy="594" r="15" fill="#E8F1FF"/>
      ${T(50, 599, "R", 12, "#0057B8", 700, "middle")}
      ${T(78, 589, "Rewe Markt", 13, "#0B2447", 600)}
      ${T(78, 607, "Gestern", 11, "#657C9E", 500)}
      ${T(302, 599, "-€42,18", 13, "#0B2447", 700, "end")}
      `,
    })}
    `,
  });
scenes["carre-mobility"] = (index) =>
  artFrame({
    bg1: "#FFF2EC",
    bg2: "#FFD0BF",
    halo: "#FFFFFF",
    ink: "#16232E",
    index,
    content: `
    ${tag({ label: "carré mobility", dot: "#FF5A3C", bg: "#16232E", color: "#FFFFFF" })}
    ${tag({ label: "Mobility · UX/UI", dot: "#FF5A3C", x: 1294, y: 58, color: "#16232E" })}

    ${panel({
      id: "cm-nearby",
      x: 210,
      y: 148,
      w: 420,
      h: 190,
      rotate: -2,
      inner: `
      ${T(26, 42, "Nearby rides", 14, "#7A8794", 600)}
      <rect x="318" y="20" width="78" height="28" rx="14" fill="#E7F8F3"/>
      ${T(357, 39, "Live", 12, "#0E8A78", 700, "middle")}
      <rect x="24" y="60" width="372" height="50" rx="16" fill="#F2F7F9"/>
      <rect x="38" y="70" width="30" height="30" rx="9" fill="#16232E"/>
      <path d="M45 89 l4 -9 l5 5 l5 -7 l4 11z" fill="#FF5A3C"/>
      ${T(82, 82, "VW ID.3", 14, "#16232E", 650)}
      ${T(82, 100, "2 min away · 80% charge", 11, "#7A8794", 500)}
      ${T(382, 90, "€0.29/min", 13, "#16232E", 700, "end")}
      <rect x="24" y="120" width="372" height="50" rx="16" fill="#F2F7F9"/>
      <rect x="38" y="130" width="30" height="30" rx="9" fill="#FF5A3C"/>
      ${T(52, 152, "e", 14, "#FFFFFF", 700, "middle")}
      ${T(82, 142, "e-Scooter", 14, "#16232E", 650)}
      ${T(82, 160, "4 min away · 64% battery", 11, "#7A8794", 500)}
      ${T(382, 150, "€0.19/min", 13, "#16232E", 700, "end")}
      `,
    })}

    <g>
      <ellipse cx="472" cy="692" rx="238" ry="30" fill="#16232E" opacity="0.16" filter="url(#blur20)"/>
      <path d="M270 610 C276 556 316 526 372 518 L428 458 C446 438 486 430 538 432 L620 446 C666 456 704 496 716 550 L724 596 C728 626 708 648 680 648 L306 648 C286 648 268 634 270 610 Z" fill="#FF5A3C"/>
      <path d="M272 602 C292 588 330 580 372 588 L716 594 L724 596 C728 626 708 648 680 648 L306 648 C286 648 268 634 270 610 Z" fill="#E8452A"/>
      <path d="M405 516 L446 470 C458 458 478 454 500 454 L500 516 Z" fill="#132B3C"/>
      <path d="M516 454 L548 456 C582 460 608 482 626 516 L516 516 Z" fill="#132B3C"/>
      <path d="M568 470 L596 480 C604 490 608 500 610 508 L568 508 Z" fill="#2F617A" opacity="0.7"/>
      <path d="M405 516 L446 470 C452 464 460 458 470 456 L470 516 Z" fill="#2F617A" opacity="0.55"/>
      <line x1="510" y1="520" x2="510" y2="620" stroke="#C7371F" stroke-width="3"/>
      <rect x="520" y="558" width="34" height="10" rx="5" fill="#16232E"/>
      <rect x="386" y="558" width="34" height="10" rx="5" fill="#16232E"/>
      <path d="M272 574 q20 -8 40 -2 l0 22 q-20 4 -40 -2z" fill="#FFE08A"/>
      <path d="M716 574 q-18 -8 -36 -2 l0 22 q18 4 36 -2z" fill="#FFE08A"/>
      <path d="M286 606 h96" stroke="#FFC2B5" stroke-width="4" stroke-linecap="round" opacity="0.8"/>
      <circle cx="372" cy="644" r="52" fill="#16232E"/>
      <circle cx="372" cy="644" r="28" fill="#687786"/>
      <circle cx="372" cy="644" r="12" fill="#E7EDF2"/>
      <circle cx="632" cy="644" r="52" fill="#16232E"/>
      <circle cx="632" cy="644" r="28" fill="#687786"/>
      <circle cx="632" cy="644" r="12" fill="#E7EDF2"/>
      <rect x="434" y="432" width="46" height="10" rx="5" fill="#16232E" opacity="0.25"/>
    </g>

    ${panel({
      id: "cm-growth",
      x: 1144,
      y: 522,
      w: 296,
      h: 132,
      rotate: 2,
      inner: `
      ${T(24, 40, "Signup growth", 13, "#7A8794", 600)}
      ${T(24, 88, "+200%", 34, "#16232E", 700)}
      <path d="M188 94 l24 -20 l22 8 l28 -30" fill="none" stroke="#FF5A3C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M252 50 l12 2 l-2 12" fill="none" stroke="#FF5A3C" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      ${T(24, 116, "After app redesign · 2023", 11, "#7A8794", 500)}
      `,
    })}

    ${phone({
      id: "cm-phone",
      x: 812,
      y: 80,
      w: 340,
      body: "#16232E",
      screen: "#F7F9FB",
      inner: `
      <rect width="340" height="132" fill="#FFFFFF"/>
      ${T(24, 62, "carré", 24, "#16232E", 700, "start", 'letter-spacing="-0.8"')}
      <rect x="94" y="43" width="11" height="11" rx="3" fill="#FF5A3C"/>
      <circle cx="296" cy="54" r="20" fill="#F1F4F7"/>
      ${T(296, 59, "HB", 11, "#16232E", 700, "middle")}
      ${T(24, 108, "Find your next ride", 14, "#253644", 600)}
      <circle cx="306" cy="102" r="17" fill="#FF5A3C"/>
      <path d="M300 102 h12 M306 96 v12" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>

      <rect x="0" y="132" width="340" height="318" fill="#DCEFF2"/>
      <path d="M-10 200 L350 178 M-10 310 L350 284 M70 132 L112 450 M228 132 L286 450" stroke="#FFFFFF" stroke-width="16"/>
      <path d="M-10 200 L350 178 M-10 310 L350 284" stroke="#C6E1E6" stroke-width="2"/>
      <rect x="42" y="218" width="66" height="46" rx="8" fill="#C4E7D2"/>
      <rect x="224" y="198" width="72" height="54" rx="8" fill="#C4E7D2"/>
      <rect x="188" y="320" width="72" height="50" rx="8" fill="#C4E7D2"/>
      <path d="M82 384 C128 344 168 368 204 314 C226 282 244 246 262 214" fill="none" stroke="#FF5A3C" stroke-width="4" stroke-dasharray="9 8" stroke-linecap="round"/>
      <circle cx="82" cy="384" r="10" fill="#FFFFFF" stroke="#FF5A3C" stroke-width="4"/>
      <circle cx="262" cy="214" r="13" fill="#FF5A3C" stroke="#FFFFFF" stroke-width="4"/>
      <g transform="translate(156 258)">
        <circle r="24" fill="#16232E"/>
        <path d="M-13 5 l4 -10 l9 2 l4 8 h-17z M-1 -3 l3 -6 l8 1 l4 8z" fill="#FF5A3C"/>
        <circle cx="-7" cy="7" r="4" fill="#FFFFFF"/>
        <circle cx="9" cy="7" r="4" fill="#FFFFFF"/>
      </g>
      <rect x="226" y="342" width="88" height="30" rx="15" fill="#16232E"/>
      ${T(270, 362, "2 min away", 11, "#FFFFFF", 650, "middle")}

      <rect x="0" y="436" width="340" height="256" rx="26" fill="#FFFFFF"/>
      ${T(24, 474, "Available now", 17, "#16232E", 700)}
      ${T(316, 474, "See map", 12, "#FF5A3C", 650, "end")}
      <rect x="20" y="490" width="300" height="76" rx="18" fill="#F4F7F9"/>
      <rect x="34" y="504" width="48" height="48" rx="14" fill="#16232E"/>
      <path d="M42 536 l6 -14 l8 8 l8 -11 l7 17z" fill="#FF5A3C"/>
      ${T(96, 520, "VW ID.3", 15, "#16232E", 700)}
      ${T(96, 542, "2 min · 80% battery", 11, "#7A8794", 500)}
      ${T(304, 524, "€0.29/min", 13, "#16232E", 700, "end")}
      <rect x="244" y="536" width="60" height="22" rx="11" fill="#FF5A3C"/>
      ${T(274, 551, "Unlock", 10, "#FFFFFF", 700, "middle")}

      <rect x="20" y="580" width="300" height="66" rx="18" fill="#F4F7F9"/>
      <rect x="34" y="590" width="46" height="46" rx="14" fill="#FFE8E2"/>
      ${T(57, 620, "e", 18, "#FF5A3C", 700, "middle")}
      ${T(94, 606, "e-Scooter", 14, "#16232E", 700)}
      ${T(94, 626, "4 min · 64% battery", 11, "#7A8794", 500)}
      ${T(304, 612, "€0.19/min", 12, "#16232E", 700, "end")}
      `,
    })}
    `,
  });
// SCENES

export function workArtSvg({ slug, index, title, sub, accent }) {
  const fn = scenes[slug];
  return fn ? fn(index, { title, sub, accent }) : "";
}
