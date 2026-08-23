import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import {
  articles,
  caseStudies,
  certifications,
  education,
  metrics,
  profile,
  services,
  sideProjects,
  skills,
  timeline,
} from "../lib/data";

const adapter = new PrismaPg(process.env.DATABASE_URL ?? "");
const prisma = new PrismaClient({ adapter });

async function main() {
  await prisma.contactMessage.deleteMany();
  await prisma.caseStudySection.deleteMany();
  await prisma.caseStudy.deleteMany();
  await prisma.service.deleteMany();
  await prisma.timelineEntry.deleteMany();
  await prisma.project.deleteMany();
  await prisma.metric.deleteMany();
  await prisma.skill.deleteMany();
  await prisma.certification.deleteMany();
  await prisma.education.deleteMany();
  await prisma.profile.deleteMany();

  await prisma.profile.create({
    data: {
      name: profile.name,
      tagline: profile.tagline,
      role: profile.role,
      location: profile.location,
      email: profile.email,
      phone: profile.phone,
      calendly: profile.calendly,
      cvUrl: profile.cvUrl,
      linkedin: profile.linkedin,
      medium: profile.medium,
      bio: profile.bio,
    },
  });

  for (const [i, c] of caseStudies.entries()) {
    await prisma.caseStudy.create({
      data: {
        slug: c.slug,
        index: c.index,
        title: c.title,
        tagline: c.tagline,
        industry: c.industry,
        type: c.type,
        company: c.company,
        role: c.role,
        tools: c.tools,
        year: c.year,
        duration: c.duration,
        impact: c.impact,
        summary: c.summary,
        featured: c.featured,
        accent: c.accent ?? false,
        hasDetail: c.hasDetail,
        href: c.href ?? null,
        hrefLabel: c.hrefLabel ?? null,
        cover: c.cover ?? null,
        sortOrder: i,
        sections: {
          create: (c.sections ?? []).map((s, si) => ({
            heading: s.heading,
            paragraphs: s.paragraphs,
            bullets: s.bullets ?? [],
            metricValue: s.metric?.value ?? null,
            metricLabel: s.metric?.label ?? null,
            sortOrder: si,
          })),
        },
      },
    });
  }

  for (const [i, s] of services.entries()) {
    await prisma.service.create({
      data: {
        index: s.index,
        title: s.title,
        description: s.description,
        points: s.points,
        sortOrder: i,
      },
    });
  }

  for (const [i, t] of timeline.entries()) {
    await prisma.timelineEntry.create({
      data: {
        role: t.role,
        company: t.company,
        period: t.period,
        location: t.location,
        description: t.description,
        highlights: t.highlights,
        sortOrder: i,
      },
    });
  }

  for (const s of skills) {
    await prisma.skill.create({ data: { name: s } });
  }
  for (const c of certifications) {
    await prisma.certification.create({ data: { name: c } });
  }
  for (const e of education) {
    await prisma.education.create({
      data: { degree: e.degree, school: e.school, year: e.year || null },
    });
  }
  for (const [i, m] of metrics.entries()) {
    await prisma.metric.create({
      data: { value: m.value, label: m.label, sortOrder: i },
    });
  }
  for (const [i, p] of sideProjects.entries()) {
    await prisma.project.create({
      data: {
        title: p.title,
        tagline: p.tagline,
        href: p.href ?? null,
        hrefLabel: p.hrefLabel ?? null,
        kind: "side",
        sortOrder: i,
      },
    });
  }
  for (const [i, a] of articles.entries()) {
    await prisma.project.create({
      data: {
        title: a.title,
        tagline: a.tagline,
        href: a.href ?? null,
        hrefLabel: a.hrefLabel ?? null,
        kind: "article",
        sortOrder: i,
      },
    });
  }

  console.log("Seed complete.");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
