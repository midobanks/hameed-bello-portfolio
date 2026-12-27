import type {
  CaseStudy,
  Metric,
  Profile,
  Project,
  Service,
  TimelineEntry,
} from "./types";

export type { CaseStudy, Service, TimelineEntry, Project, Metric, Profile }; 

export const caseStudies: CaseStudy[] = [
  {
    slug: "zakahnisab",
    index: "01",
    title: "ZakahNisab",
    tagline:
      "Conceived, designed, built and launched an AI-enabled financial guidance platform end-to-end.",
    industry: "FinTech | AI",
    type: "0→1 Product",
    company: "ZakahNisab",
    role: "Founder / Technical Product Builder",
    tools: ["Node.js", "Prisma", "PostgreSQL", "Vercel", "Claude", "Antigravity"],
    year: "2026",
    duration: "Ongoing",
    impact: "0→1",
    summary:
      "A flagship 0→1 build — from problem definition, product strategy and MVP to UX/UI, technical implementation, deployment and optimisation — using an AI-native workflow to move from concept to working product fast.",
    featured: true,
    accent: true,
    hasDetail: true,
    cover: "/images/covers/zakahnisab.png",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Complex financial guidance is hard to access, hard to compute correctly, and rarely tailored to the individual. Most people abandon or mistrust tools that bury a simple question under jargon and rigid flows.",
          "The core challenge was to simplify a complex financial calculation and guidance journey into something a non-expert can complete confidently in minutes.",
        ],
        bullets: [
          "Owned problem definition and product strategy as an independent 0→1 builder",
          "Defined the MVP around the single highest-value user journey",
          "Prioritised ruthlessly — validated the core experience before overbuilding",
        ],
      },
      {
        heading: "The approach",
        paragraphs: [
          "As founder, builder and designer I made every product, UX, technical and prioritisation decision myself. I applied AI-assisted development and prompt engineering to accelerate discovery, prototyping, implementation and iteration.",
          "The stack — Node.js, API routes, Prisma, PostgreSQL and Vercel — was chosen for speed and simplicity, with third-party integrations handled through a thin API layer.",
        ],
        bullets: [
          "Designed UX/UI and built the product with an AI-native workflow",
          "Used prompt engineering to compress the path from idea to working product",
          "Deployed, QA'd and optimised continuously rather than polishing in isolation",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "A launched, working AI-enabled financial product built end-to-end — the kind of velocity and ownership that comes from combining product strategy, design and hands-on technical delivery.",
        ],
        metric: {
          value: "0→1",
          label: "concept to shipped product, end-to-end",
        },
      },
    ],
  },
  {
    slug: "nis",
    index: "02",
    title: "Nigeria Immigration Service",
    tagline:
      "Redesigned passport document verification with an AI-assisted flow — cutting review from 15–20 minutes to seconds.",
    industry: "GovTech | AI Document Processing",
    type: "UX Case Study",
    company: "Nigeria Immigration Service",
    role: "Product Manager",
    tools: ["Miro", "Figma", "Whimsical"],
    year: "2023",
    duration: "8 weeks",
    impact: "15–20 min → seconds",
    summary:
      "A document-processing case study for a government entity. Manual, labour-intensive verification created 12–18 week wait times. The solution automates extraction, completeness, consistency and correctness checks with AI.",
    featured: true,
    hasDetail: true,
    cover: "/images/covers/nis.png",
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "The Nigeria Immigration Service processes passports manually. Reviewers check each of up to 27 document types for authenticity, completeness, consistency and correctness — an average of 15–20 minutes per document, with no standard templates across submissions.",
          "The result: renewal waiting times ballooned from 3 weeks to 12–18 weeks, and first-time applications from 6 weeks to 9 months. A single reviewer could only clear 24–32 documents a day.",
        ],
        bullets: [
          "Process is manual and time-consuming",
          "No standardisation of document formats",
          "~15 minutes of manual checks per document",
          "Thousands of documents processed monthly",
        ],
        metric: {
          value: "15–20 min",
          label: "manual review time per document",
        },
      },
      {
        heading: "The solution concept",
        paragraphs: [
          "A user-friendly upload interface paired with an AI model that classifies document types and verifies correctness and completeness in seconds. Valid, compliant documents are approved and the applicant books biometric capture; specific failures trigger a targeted re-upload instead of a blanket rejection.",
        ],
        bullets: [
          "Automatically extract information from documents",
          "Check completeness and standardise structure",
          "Verify consistency and correctness",
          "Recommend justified approval or rejection",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "The concept cuts review from minutes to seconds, allowing far more applications to be processed daily and dramatically reducing passport wait times.",
        ],
        metric: {
          value: "seconds",
          label: "vs. 15–20 minutes of manual review",
        },
      },
    ],
  },
  {
    slug: "amazon",
    index: "03",
    title: "Amazon Shopfloor UX Audit",
    tagline:
      "A UX audit of handheld scanner interfaces that reduced operational errors by up to 60%.",
    industry: "Logistics | Supply Chain",
    type: "UX Audit",
    company: "Amazon GmbH",
    role: "UX Designer",
    tools: ["UX Research", "Interface Design"],
    year: "2021",
    duration: "Ongoing",
    impact: "60% fewer errors",
    summary:
      "Working inside Amazon's high-volume fulfillment environment, I audited the handheld scanner interfaces used by warehouse associates and recommended two interface changes that cut operational errors by up to 60%.",
    featured: true,
    hasDetail: true,
    cover: "/images/covers/amazon.png",
    sections: [
      {
        heading: "Context",
        paragraphs: [
          "As a Warehouse Associate at Amazon, I used the handheld scanner interfaces on the shop floor every day. Firsthand exposure made the usability problems concrete — where associates stumbled, misread, and made errors.",
          "I conducted a UX audit of the interfaces, mapping the moments where the tool fought the worker instead of helping them.",
        ],
        bullets: [
          "Direct, daily exposure to operational technology",
          "Usability issues identified from real usage, not assumptions",
          "Findings grounded in the actual picking workflow",
        ],
      },
      {
        heading: "Findings & changes",
        paragraphs: [
          "Two targeted interface changes addressed the highest-frequency error points. The changes reduced operational errors by up to 60% and improved shop-floor work quality.",
        ],
        bullets: [
          "Reduced operational errors by up to 60%",
          "Improved work quality on the shop floor",
          "Changes were small in scope, large in impact",
        ],
        metric: {
          value: "60%",
          label: "reduction in operational errors",
        },
      },
      {
        heading: "Why it matters",
        paragraphs: [
          "Logistics and fulfillment systems are products too — often the most used, most under-designed products in a company. This work is the foundation of my belief that operational reality is the best source of product insight.",
        ],
      },
    ],
  },
  {
    slug: "renteasy",
    index: "04",
    title: "RentEasy",
    tagline: "A PRD for a smart rental platform in Nigeria.",
    industry: "PropTech",
    type: "PRD",
    company: "RentEasy",
    role: "Product Manager",
    tools: ["Miro", "Figma"],
    year: "2022",
    duration: "Case study",
    impact: "PRD",
    summary:
      "A full product requirements document for RentEasy, a smart rental platform for the Nigerian market — PM case study.",
    featured: false,
    hasDetail: false,
    href: "https://medium.com/@bholamide/prd-for-renteasy-a-proptech-platform-pm-case-study-f624be915cd2",
    hrefLabel: "Read on Medium",
    cover: "/images/covers/renteasy.png",
  },
  {
    slug: "wise",
    index: "05",
    title: "Wise",
    tagline: "A product teardown of Wise (ex. TransferWise).",
    industry: "FinTech",
    type: "Teardown",
    company: "Wise",
    role: "Product Analyst",
    tools: ["Figma", "Miro"],
    year: "2022",
    duration: "Case study",
    impact: "Teardown",
    summary:
      "A structured product teardown of Wise, dissecting its positioning, flows and growth mechanics.",
    featured: false,
    hasDetail: false,
    href: "https://drive.google.com/file/d/1P4OT4NYf484DxQFqjHeNhxEsI9G3QEkK/view?usp=sharing",
    hrefLabel: "Open teardown",
    cover: "/images/covers/wise.png",
  },
  {
    slug: "kindervest",
    index: "06",
    title: "KinderVest",
    tagline: "A PRD for a financial literacy app for kids.",
    industry: "Finance | Education",
    type: "PRD",
    company: "KinderVest",
    role: "Product Manager",
    tools: ["Figma", "Miro"],
    year: "2023",
    duration: "Case study",
    impact: "PRD",
    summary:
      "A product requirements document for KinderVest, a financial literacy application designed for children.",
    featured: false,
    hasDetail: false,
    href: "https://medium.com/@bholamide/kindervest-case-study-d51df9b4f365",
    hrefLabel: "Read on Medium",
    cover: "/images/covers/kindervest.png",
  },
  {
    slug: "just-eat",
    index: "07",
    title: "Just Eat Takeaway",
    tagline: "A business requirements document for a food delivery giant.",
    industry: "FoodTech",
    type: "BRD",
    company: "Just Eat Takeaway",
    role: "Product Manager",
    tools: ["Confluence", "Jira"],
    year: "2022",
    duration: "Case study",
    impact: "BRD",
    summary:
      "A business requirement document for Just Eat Takeaway covering the delivery experience end to end.",
    featured: false,
    hasDetail: false,
    href: "https://drive.google.com/file/d/1atdfypFiY2FU__8WRVV-VYutlxDxsMyK/view?usp=drive_link",
    hrefLabel: "Open BRD",
    cover: "/images/covers/just-eat.png",
  },
  {
    slug: "piggyvest",
    index: "08",
    title: "PiggyVest",
    tagline: "A customer journey map of the PiggyVest savings experience.",
    industry: "FinTech",
    type: "Journey Map",
    company: "PiggyVest",
    role: "Product Designer",
    tools: ["Figma", "Miro"],
    year: "2023",
    duration: "Case study",
    impact: "Journey map",
    summary:
      "A customer journey map for PiggyVest, mapping moments, emotions and opportunities across the savings journey.",
    featured: true,
    hasDetail: false,
    href: "https://docs.google.com/presentation/d/1IPJxaDzLspwJumZOluT8um2yJCxHd4Bi_EiKODq_4kA/edit?usp=sharing",
    hrefLabel: "Open journey map",
    cover: "/images/covers/piggyvest.png",
  },
  {
    slug: "whatsapp",
    index: "09",
    title: "WhatsApp",
    tagline: "A product teardown of WhatsApp's messaging experience.",
    industry: "Messaging",
    type: "Teardown",
    company: "WhatsApp",
    role: "Product Analyst",
    tools: ["Figma", "Miro"],
    year: "2022",
    duration: "Case study",
    impact: "Teardown",
    summary:
      "A product teardown of WhatsApp, looking at information architecture, core loops and design decisions.",
    featured: false,
    hasDetail: false,
    href: "https://drive.google.com/file/d/1u7TZRau2aGDSLV3RPbj7FIXSxg9fRsah/view?usp=sharing",
    hrefLabel: "Open teardown",
    cover: "/images/covers/whatsapp.png",
  },
  {
    slug: "n26-vault",
    index: "10",
    title: "N26 Vault",
    tagline: "Introducing N26 Vault — fixed-term saving for enhanced growth.",
    industry: "FinTech",
    type: "Feature",
    company: "N26",
    role: "Product Designer",
    tools: ["Figma", "Prototyping"],
    year: "2023",
    duration: "Case study",
    impact: "New feature",
    summary:
      "A concept for N26 Vault, a fixed-term savings feature designed to drive enhanced savings growth.",
    featured: false,
    hasDetail: false,
    href: "https://midobanksproject.webflow.io/n26-vault",
    hrefLabel: "View case study",
    cover: "/images/covers/n26-vault.png",
  },
  {
    slug: "vr-bank",
    index: "11",
    title: "VR Bank",
    tagline: "Transforming VR Bank's mobile app for 3x millennial adoption.",
    industry: "FinTech",
    type: "UX/UI",
    company: "VR Bank GmbH",
    role: "Product Designer",
    tools: ["Figma", "Prototyping"],
    year: "2023",
    duration: "Case study",
    impact: "3x adoption",
    summary:
      "A mobile app transformation for VR Bank GmbH aimed at tripling millennial adoption.",
    featured: true,
    hasDetail: false,
    href: "https://midobanks-projects.webflow.io/vr-bank",
    hrefLabel: "View case study",
    cover: "/images/covers/vr-bank.png",
  },
  {
    slug: "carre-mobility",
    index: "12",
    title: "Carré Mobility",
    tagline: "Improving Carré Mobility's app for 200% more signups and engagement.",
    industry: "Mobility",
    type: "UX/UI",
    company: "Carré Mobility GmbH",
    role: "Product Designer",
    tools: ["Figma", "Prototyping"],
    year: "2023",
    duration: "Case study",
    impact: "200% signups",
    summary:
      "A mobile app improvement program for Carré Mobility targeting a 200% increase in signups and user engagement.",
    featured: true,
    hasDetail: false,
    href: "https://midobanksproject.webflow.io/carremobility",
    hrefLabel: "View case study",
    cover: "/images/covers/carre-mobility.png",
  },
];

export const services: Service[] = [
  {
    index: "01",
    title: "Product Strategy & Discovery",
    description:
      "I turn ambiguous business goals into a clear product direction — who it's for, what to build first and how we'll know it worked. Discovery is grounded in real users and frontline operations, not assumptions.",
    points: [
      "Discovery interviews & research synthesis",
      "Vision, roadmap & prioritisation",
      "PRDs, user stories & acceptance criteria",
      "0→1 MVP scoping & validation",
    ],
  },
  {
    index: "02",
    title: "UX & Product Design",
    description:
      "I design the flow before the surface. That means mapping the journey, removing friction and prototyping in Figma until the experience feels obvious — with accessible, reusable UI ready for engineering.",
    points: [
      "User flows, journey maps & IA",
      "Wireframes, UI & clickable prototypes",
      "Design systems & component libraries",
      "Usability testing & WCAG 2.2 AA",
    ],
  },
  {
    index: "03",
    title: "AI-Native Building",
    description:
      "I don't stop at the spec. With Node.js, Prisma, PostgreSQL and AI-assisted development in Claude and Antigravity, I build working products and internal tools — so teams can test real software sooner.",
    points: [
      "0→1 web apps & MVP builds",
      "AI-assisted development & prompt engineering",
      "API design, data modelling & integrations",
      "Internal tools & workflow automation",
    ],
  },
  {
    index: "04",
    title: "Delivery & Operations",
    description:
      "I keep delivery grounded in how work actually gets done. From sprint planning to rollout and measurement, I align stakeholders, track the metrics that matter and improve the process as we go.",
    points: [
      "Agile delivery with Scrum & Kanban",
      "Stakeholder alignment & communication",
      "Metrics, experimentation & rollout",
      "Process mapping & operational optimisation",
    ],
  },
];

export const timeline: TimelineEntry[] = [
  {
    role: "Founder / Technical Product Builder",
    company: "ZakahNisab",
    period: "May 2026 — Present",
    location: "Germany",
    description:
      "AI-enabled financial guidance platform. Conceived, designed, built and launched end-to-end with an AI-native workflow.",
    highlights: [
      "0→1 product from problem definition to deployment",
      "Built with Node.js, Prisma, PostgreSQL, Vercel, Claude and Antigravity",
      "AI-assisted development and prompt engineering at every stage",
    ],
  },
  {
    role: "Captain / Operations Lead — Stockflow & Quality",
    company: "Picnic Technologies GmbH",
    period: "Aug 2025 — Present",
    location: "Hannover, Germany",
    description:
      "Leading stockflow and quality within fulfillment operations — stock accuracy, reliability and on-time fulfilment.",
    highlights: [
      "Promoted from Shopper to Captain",
      "Record 99.5% nationwide stock completeness",
      "Trained and onboarded 2 Stockflow Captains",
      "Built an internal shift-planning tool",
    ],
  },
  {
    role: "UX/UI Design Teacher",
    company: "ReDI School",
    period: "Jan 2024 — Present",
    location: "Germany",
    description:
      "Teaching UX/UI design and product design to learners from diverse backgrounds.",
    highlights: [
      "Research, ideation, wireframing, prototyping, usability",
      "Mentoring and structured feedback",
    ],
  },
  {
    role: "Associate Product Manager",
    company: "Dorewa Ltd",
    period: "Oct 2023 — Sep 2024",
    location: "Abuja, Nigeria",
    description:
      "Carbon-credit marketplace. Owned roadmapping, strategy and PRDs for a climate-tech startup.",
    highlights: [
      "70% product adoption",
      "50% faster delivery, 25% shorter timelines",
      "45% increase in stakeholder satisfaction",
      "18% lift in engagement and retention via experimentation",
    ],
  },
  {
    role: "Product Designer",
    company: "Conxai Technologies GmbH",
    period: "May 2023 — Oct 2023",
    location: "Munich, Germany",
    description:
      "Sole product designer across AI-powered construction technology products.",
    highlights: [
      "2 products from concept to launch",
      "~70% improvement in project efficiency",
      "82% adoption of front-end solutions",
      "1st Prize, Hilti innovation hackathon",
      "Design systems aligned to WCAG 2.2 AA",
    ],
  },
  {
    role: "Warehouse & Logistics Supervisor",
    company: "DHL GmbH",
    period: "Jul 2022 — Feb 2023",
    location: "Germany",
    description:
      "Supervised warehouse and logistics workflows in a high-volume environment.",
    highlights: [
      "95% of logistics workflow goals",
      "99% inventory accuracy",
    ],
  },
  {
    role: "Product Designer / Product Delivery",
    company: "Crust Africa",
    period: "Jul 2021 — Mar 2023",
    location: "Abuja, Nigeria",
    description:
      "Fintech products spanning onboarding, KYC, banking, savings, POS and internal tools.",
    highlights: [
      "Crustler payments platform: 37% engagement uplift",
      "6 critical product enhancements → 5% churn reduction",
      "Scrum and Kanban delivery",
    ],
  },
  {
    role: "Warehouse Associate",
    company: "Amazon GmbH",
    period: "May 2021 — Jan 2022",
    location: "Germany",
    description:
      "High-volume fulfillment with direct exposure to warehouse systems and operational technology.",
    highlights: [
      "UX audit of handheld scanner interfaces",
      "2 interface changes → up to 60% fewer operational errors",
    ],
  },
];

export const metrics = [
  { value: "99.5%", label: "nationwide stock completeness at Picnic" },
  { value: "60%", label: "reduction in operational errors at Amazon" },
  { value: "70%", label: "product adoption on the Dorewa marketplace" },
  { value: "37%", label: "engagement uplift on Crustler" },
];

export const skills = [
  "Figma",
  "Webflow",
  "Bubble",
  "Miro",
  "Whimsical",
  "Confluence",
  "Jira",
  "Looker Studio",
  "Prisma",
  "PostgreSQL",
  "Node.js",
  "Vercel",
  "APIs",
  "Claude",
  "Antigravity",
  "AI-assisted development",
  "Prompt engineering",
  "UX/UI design",
  "Prototyping",
  "Design systems",
  "Agile",
  "Scrum",
  "Kanban",
];

export const certifications = [
  "Six Sigma Yellow Belt",
  "Scrum Fundamentals",
  "Google UX Design Professional Certificate",
  "Google IT Support Professional Certificate",
];

export const education = [
  {
    degree: "MBA, Artificial Intelligence & Cybersecurity",
    school: "Nexford University",
    year: "2026",
  },
  {
    degree: "MSc, International Agribusiness & Development Economics",
    school: "University of Göttingen",
    year: "",
  },
  {
    degree: "Associate Degree, Product Management",
    school: "AltSchool Africa",
    year: "",
  },
];

export const sideProjects: Project[] = [
  {
    title: "ZakahNisab",
    tagline: "AI-enabled financial guidance platform — built 0→1 with AI-assisted development.",
  },
  {
    title: "SortingHero",
    tagline: "A solution for the German recycling ecosystem — the change I'd love to see in society.",
    href: "https://docs.google.com/presentation/d/1yrA_BpcPBetETSpP6Y2BL4q7LekhC0ii/edit?usp=drive_link",
    hrefLabel: "View deck",
  },
  {
    title: "KinderVest",
    tagline: "Financial literacy for kids — a PRD case study turned side project.",
    href: "https://medium.com/@bholamide/kindervest-case-study-d51df9b4f365",
    hrefLabel: "Read on Medium",
  },
  {
    title: "Shift-Planning Tool",
    tagline: "An internal tool at Picnic that helps captains plan shopper capacity and shift end-times.",
  },
];

export const articles: Project[] = [
  {
    title: "PM Case Study: Enhancing Operational Efficiency Through UX Audit at Amazon GmbH",
    tagline: "Logistics | Supply Chain",
    href: "https://medium.com/@bholamide/pm-case-study-enhancing-operational-efficiency-through-ux-audit-at-amazon-gmbh-b28b7004a86f",
    hrefLabel: "Read on Medium",
  },
  {
    title: "PRD for RentEasy, a Smart Rental Platform in Nigeria",
    tagline: "PropTech",
    href: "https://medium.com/@bholamide/prd-for-renteasy-a-proptech-platform-pm-case-study-f624be915cd2",
    hrefLabel: "Read on Medium",
  },
  {
    title: "KinderVest Case Study",
    tagline: "Finance | Education",
    href: "https://medium.com/@bholamide/kindervest-case-study-d51df9b4f365",
    hrefLabel: "Read on Medium",
  },
];

export const profile: Profile = {
  name: "Hameed Bello",
  tagline:
    "I turn operational chaos and complex problems into simple, shipping products.",
  role: "Product Manager & Designer",
  location: "Hannover, Germany",
  email: "bholamide@gmail.com",
  phone: "+49 178 9377504",
  calendly: "https://calendly.com/midobanks/30min",
  cvUrl: "https://drive.google.com/file/d/1nJXk9WE9j_W-d_xxYiXaAJzE_zGIE2DK/view?usp=sharing",
  linkedin: "https://www.linkedin.com/in/bholamide/",
  medium: "https://medium.com/@bholamide/",
  bio: [
    "I'm a Product Manager and Designer with 4+ years turning complex, high-stakes workflows into products people actually use. I've worked across fintech, climate tech, logistics and high-volume fulfillment — from 0→1 startups to frontline operations at Amazon, DHL and Picnic.",
    "My approach is simple: get close to the real problem, frame it clearly, then move fast from PRD and prototype to a working product. I use AI-native workflows to build and test ideas myself, which means fewer handoffs, clearer decisions and faster learning.",
    "Whether it's a scrappy 0→1 build or an under-performing internal tool, I like owning the full arc — discovery, strategy, UX, delivery and the metrics that prove it worked.",
  ],
};

export const links = {
  calendly: profile.calendly,
  cv: profile.cvUrl,
  linkedin: profile.linkedin,
  medium: profile.medium,
  email: profile.email,
  phone: profile.phone,
  location: profile.location,
};
