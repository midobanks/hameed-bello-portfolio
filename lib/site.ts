export type NavLink = { href: string; label: string };

export type Sticker = {
  text: string;
  color: string;
  left: string;
  top: string;
  rotate: string;
  corner?: boolean;
};

export type PlaygroundItem = {
  id: string;
  title: string;
  kind: string;
  cat: "ui" | "strategy" | "tools";
  year: string;
  src: string;
  alt: string;
};

export type ProcessStep = {
  n: string;
  title: string;
  body: string;
  chips: string[];
};

export type ToolItem = {
  name: string;
  short: string;
  note: string;
  tone: string;
  x: number;
  y: number;
};

export type BuiltItem = {
  n: string;
  name: string;
  desc: string;
  highlight: string;
  type: string;
  year: string;
  href?: string;
  internal?: boolean;
};

export type FaqItem = { q: string; a: string };

export const navLinks: NavLink[] = [
  { href: "/#work", label: "Works" },
  { href: "/#services", label: "Services" },
  { href: "/#contact", label: "Contact me" },
  { href: "/about", label: "About me" },
];

export const workedWith = [
  { name: "Picnic" },
  { name: "DHL" },
  { name: "Amazon" },
  { name: "Crust Africa" },
  { name: "Conxai" },
  { name: "Dorewa" },
  { name: "ReDI School" },
];

export type FeedShot = {
  src: string;
  alt: string;
  name: string;
  initials: string;
  tag: string;
  time: string;
  color: string;
};

export const feedShots: FeedShot[] = [
  { src: "/images/site/feed-01.webp", alt: "ZakahNisab financial guidance interface concept", name: "ZakahNisab", initials: "ZN", tag: "0→1 FinTech build", time: "2h", color: "#00abfa" },
  { src: "/images/site/feed-02.webp", alt: "Nigeria Immigration Service document verification flow", name: "NIS", initials: "NI", tag: "UX case study", time: "5h", color: "#0c64df" },
  { src: "/images/site/feed-03.webp", alt: "Amazon shopfloor scanner UX audit", name: "Amazon", initials: "AM", tag: "UX audit", time: "1d", color: "#ff9900" },
  { src: "/images/site/feed-04.webp", alt: "PiggyVest savings journey map", name: "PiggyVest", initials: "PV", tag: "Journey map", time: "2d", color: "#19a53c" },
  { src: "/images/site/feed-05.webp", alt: "N26 Vault savings feature concept", name: "N26", initials: "N2", tag: "Feature concept", time: "3d", color: "#d51c1c" },
  { src: "/images/site/feed-06.webp", alt: "VR Bank mobile app concept", name: "VR Bank", initials: "VR", tag: "UX/UI concept", time: "4d", color: "#0eb6a2" },
  { src: "/images/site/feed-07.webp", alt: "Carré Mobility app concept", name: "Carré", initials: "CM", tag: "UX/UI concept", time: "5d", color: "#d10ba3" },
  { src: "/images/site/feed-08.webp", alt: "RentEasy rental platform PRD", name: "RentEasy", initials: "RE", tag: "PRD", time: "6d", color: "#faaf00" },
  { src: "/images/site/feed-09.webp", alt: "KinderVest kids finance PRD", name: "KinderVest", initials: "KV", tag: "PRD", time: "1w", color: "#0eb6a2" },
  { src: "/images/site/feed-10.webp", alt: "Just Eat Takeaway delivery BRD", name: "Just Eat", initials: "JE", tag: "BRD", time: "1w", color: "#f24e1e" },
  { src: "/images/site/feed-11.webp", alt: "Wise product teardown", name: "Wise", initials: "WI", tag: "Teardown", time: "2w", color: "#163300" },
  { src: "/images/site/feed-12.webp", alt: "WhatsApp product teardown", name: "WhatsApp", initials: "WA", tag: "Teardown", time: "2w", color: "#25d366" },
];

export const whyCopy = {
  strong: "My strength lies in simplifying complexity,",
  fade: " connecting user needs with business goals, and turning them into products I can design and build myself.",
};

export const stickers: Sticker[] = [
  { text: "Open to opportunities", color: "#d51c1c", left: "60%", top: "66%", rotate: "1.5deg" },
  { text: "I am efficient", color: "#19a53c", left: "74%", top: "62%", rotate: "12deg" },
  { text: "Let's work!", color: "#0c64df", left: "86%", top: "62.5%", rotate: "2deg", corner: true },
  { text: "I deliver 100%", color: "#faaf00", left: "64%", top: "77%", rotate: "-6.5deg" },
  { text: "Product Manager", color: "#0eb6a2", left: "78%", top: "73%", rotate: "4deg" },
  { text: "AI-native builder", color: "#d10ba3", left: "90%", top: "76%", rotate: "-4.5deg", corner: true },
];

export const playgroundCategories: { id: "all" | PlaygroundItem["cat"]; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ui", label: "Product UI" },
  { id: "strategy", label: "PRDs & research" },
  { id: "tools", label: "Internal tools" },
];

export const playgroundItems: PlaygroundItem[] = [
  {
    id: "zakahnisab",
    title: "ZakahNisab",
    kind: "AI fintech · 0→1 build",
    cat: "ui",
    year: "2026",
    src: "/images/covers/zakahnisab.png",
    alt: "ZakahNisab financial guidance platform concept art",
  },
  {
    id: "nis",
    title: "Nigeria Immigration Service",
    kind: "UX case study",
    cat: "ui",
    year: "2023",
    src: "/images/covers/nis.png",
    alt: "NIS document verification flow concept art",
  },
  {
    id: "amazon",
    title: "Amazon Shopfloor Audit",
    kind: "UX audit",
    cat: "ui",
    year: "2021",
    src: "/images/covers/amazon.png",
    alt: "Amazon handheld scanner audit concept art",
  },
  {
    id: "n26-vault",
    title: "N26 Vault",
    kind: "Feature concept",
    cat: "ui",
    year: "2023",
    src: "/images/covers/n26-vault.png",
    alt: "N26 Vault savings feature concept art",
  },
  {
    id: "vr-bank",
    title: "VR Bank App",
    kind: "UX/UI concept",
    cat: "ui",
    year: "2023",
    src: "/images/covers/vr-bank.png",
    alt: "VR Bank mobile app concept art",
  },
  {
    id: "carre-mobility",
    title: "Carré Mobility",
    kind: "UX/UI concept",
    cat: "ui",
    year: "2023",
    src: "/images/covers/carre-mobility.png",
    alt: "Carré Mobility app concept art",
  },
  {
    id: "piggyvest",
    title: "PiggyVest",
    kind: "Journey map",
    cat: "strategy",
    year: "2023",
    src: "/images/covers/piggyvest.png",
    alt: "PiggyVest savings journey map concept art",
  },
  {
    id: "renteasy",
    title: "RentEasy",
    kind: "PRD",
    cat: "strategy",
    year: "2022",
    src: "/images/covers/renteasy.png",
    alt: "RentEasy rental platform PRD concept art",
  },
  {
    id: "kindervest",
    title: "KinderVest",
    kind: "PRD",
    cat: "strategy",
    year: "2023",
    src: "/images/covers/kindervest.png",
    alt: "KinderVest kids finance PRD concept art",
  },
  {
    id: "just-eat",
    title: "Just Eat Takeaway",
    kind: "BRD",
    cat: "strategy",
    year: "2022",
    src: "/images/covers/just-eat.png",
    alt: "Just Eat Takeaway delivery BRD concept art",
  },
  {
    id: "wise",
    title: "Wise",
    kind: "Product teardown",
    cat: "strategy",
    year: "2022",
    src: "/images/covers/wise.png",
    alt: "Wise product teardown concept art",
  },
  {
    id: "whatsapp",
    title: "WhatsApp",
    kind: "Product teardown",
    cat: "strategy",
    year: "2022",
    src: "/images/covers/whatsapp.png",
    alt: "WhatsApp product teardown concept art",
  },
  {
    id: "shiftplan",
    title: "Shift-Planning Tool",
    kind: "Internal ops tool",
    cat: "tools",
    year: "2025",
    src: "/images/projects/shiftplan.png",
    alt: "Picnic shift-planning tool concept art",
  },
  {
    id: "sortinghero",
    title: "SortingHero",
    kind: "Product concept",
    cat: "tools",
    year: "2023",
    src: "/images/projects/sortinghero.png",
    alt: "SortingHero recycling concept art",
  },
];

export const processSteps: ProcessStep[] = [
  {
    n: "01",
    title: "Discover",
    body: "I start with your business, your users and the frontline reality through calls, research and a look at what already exists.",
    chips: ["Research", "Audit"],
  },
  {
    n: "02",
    title: "Define",
    body: "We turn what we learn into clear problems, user flows, priorities and PRDs, so we build the right thing first.",
    chips: ["Flows", "PRDs"],
  },
  {
    n: "03",
    title: "Design",
    body: "From wireframes to high-fidelity screens and a design system, shared early and often in Figma.",
    chips: ["UI", "Prototype"],
  },
  {
    n: "04",
    title: "Build & test",
    body: "With AI as my engineering partner, I turn the designs into a working product, then we test and iterate together.",
    chips: ["AI build", "Validate"],
  },
  {
    n: "05",
    title: "Deliver",
    body: "Developer-ready files, specs and support through launch, so nothing gets lost between design, build and the shop floor.",
    chips: ["Handoff", "Iterate"],
  },
];

export const tools: ToolItem[] = [
  { name: "Figma", short: "Fg", note: "Interfaces, design systems and prototypes", tone: "#f24e1e", x: 13, y: 24 },
  { name: "Claude", short: "Cl", note: "AI-assisted building, research and product work", tone: "#d97757", x: 30, y: 13 },
  { name: "Antigravity", short: "Ag", note: "AI-native prototyping and delivery", tone: "#4285f4", x: 68, y: 13 },
  { name: "Webflow", short: "Wf", note: "Marketing sites and no-code builds", tone: "#146ef5", x: 88, y: 23 },
  { name: "Bubble", short: "Bb", note: "Functional no-code prototypes", tone: "#0d6efd", x: 93, y: 49 },
  { name: "Miro", short: "Mi", note: "Research, flows and journey maps", tone: "#ffd02f", x: 86, y: 79 },
  { name: "Jira", short: "Jr", note: "Backlogs, sprints and delivery", tone: "#2684ff", x: 64, y: 89 },
  { name: "Confluence", short: "Cf", note: "PRDs, specs and documentation", tone: "#172b4d", x: 40, y: 90 },
  { name: "Looker Studio", short: "Ls", note: "Dashboards and product metrics", tone: "#00a1e4", x: 17, y: 85 },
  { name: "Node.js", short: "No", note: "APIs and product backends", tone: "#3c873a", x: 7, y: 62 },
  { name: "Prisma", short: "Pr", note: "Data modelling and queries", tone: "#2d3748", x: 8, y: 40 },
  { name: "PostgreSQL", short: "Pg", note: "Relational data and reporting", tone: "#336791", x: 22, y: 48 },
];

export const builtItems: BuiltItem[] = [
  {
    n: "01",
    name: "ZakahNisab",
    desc: "An AI-enabled financial guidance platform I conceived, designed, built and launched end to end — from problem definition to deployment, with an AI-native workflow.",
    highlight: "end to end",
    type: "Live product",
    year: "2026",
    href: "/work/zakahnisab",
    internal: true,
  },
  {
    n: "02",
    name: "Shift-Planning Tool",
    desc: "An internal tool I built at Picnic that helps process captains calculate shopper capacity and manage shift end-times in real time.",
    highlight: "built at Picnic",
    type: "Internal tool",
    year: "2025",
  },
  {
    n: "03",
    name: "SortingHero",
    desc: "A product concept for the German recycling ecosystem — the change I'd love to see in society, turned into a product deck.",
    highlight: "recycling ecosystem",
    type: "Product concept",
    year: "2023",
    href: "https://docs.google.com/presentation/d/1yrA_BpcPBetETSpP6Y2BL4q7LekhC0ii/edit?usp=drive_link",
  },
  {
    n: "04",
    name: "KinderVest",
    desc: "A product requirements document for a financial literacy app that helps kids build healthy money habits early.",
    highlight: "financial literacy app",
    type: "PRD",
    year: "2023",
    href: "https://medium.com/@bholamide/kindervest-case-study-d51df9b4f365",
  },
];

export const evidenceSources = [
  { tag: "Picnic Technologies", when: "2025 – now", initials: "PK", color: "#6b8e23" },
  { tag: "Amazon GmbH", when: "2021 – 2022", initials: "AM", color: "#ff9900" },
  { tag: "Dorewa Ltd", when: "2023 – 2024", initials: "DO", color: "#0c64df" },
  { tag: "Crust Africa", when: "2021 – 2023", initials: "CR", color: "#d10ba3" },
];

export const faqs: FaqItem[] = [
  {
    q: "What roles are you looking for?",
    a: "Product Manager, Technical Product Manager, AI Product Manager or Product Owner roles — plus product-and-operations hybrids. Full-time, contract or freelance, in Germany or remote.",
  },
  {
    q: "What kind of problems do you take on?",
    a: "0→1 product builds, AI-enabled workflows, fintech and marketplace products, logistics and operational tooling, UX audits and PRDs. I do my best work where design and technology directly shape the user experience.",
  },
  {
    q: "Do you work with design and engineering teams?",
    a: "Yes. I bring a UX foundation — research, flows, wireframes, prototypes and design systems — alongside PRDs, user stories and acceptance criteria, and I work comfortably in Agile teams using Scrum or Kanban.",
  },
  {
    q: "Can you actually build, not just plan?",
    a: "Yes. ZakahNisab is a 0→1 product I designed, built and shipped with Node.js, Prisma, PostgreSQL, Vercel, Claude and Antigravity. I also built an internal shift-planning tool for Picnic's operations and use AI-assisted development daily.",
  },
  {
    q: "Do you have experience outside tech?",
    a: "Plenty. I've led stockflow and quality operations at Picnic, supervised warehouse workflows at DHL, and worked as an associate at Amazon. That frontline experience is why I spot operational problems early and design for the people doing the work.",
  },
  {
    q: "Are you open to relocating or working remotely?",
    a: "I'm based in Hannover, Germany and happy to work hybrid or on-site across Germany, or remotely with teams in other time zones with regular check-ins and async updates.",
  },
  {
    q: "What do you need from me to get started?",
    a: "A short call to understand your goals, your users and any existing product, brand or research. From there I'll send a proposal with scope, timeline and next steps.",
  },
];

export const badge = {
  name: "Hameed Bello",
  role: "Product Manager & Designer",
  meta: "Hannover, DE · 2026",
  photo: "/images/hero/portrait-1.webp",
};

export const aboutFacts = [
  { k: "Experience", v: "4+ years across product, design and operations — and counting" },
  { k: "Looking for", v: "PM, Technical PM or AI PM roles. Full-time, contract or freelance." },
  { k: "Based in", v: "Hannover, Germany · working with teams anywhere" },
];

export const aboutCare = [
  "0→1 product building",
  "AI-native workflows",
  "Fintech & financial inclusion",
  "Frontline operations",
  "Process optimisation",
  "Mentoring & teaching",
];
