import {
  articles,
  certifications as staticCertifications,
  caseStudies as staticCaseStudies,
  education as staticEducation,
  metrics as staticMetrics,
  profile as staticProfile,
  services as staticServices,
  sideProjects as staticSideProjects,
  skills as staticSkills,
  timeline as staticTimeline,
} from "./data";
import { prisma } from "./db";
import type {
  CaseStudy,
  Education,
  Metric,
  Profile,
  Project,
  Service,
  TimelineEntry,
} from "./types";

export async function getCaseStudies(): Promise<CaseStudy[]> {
  try {
    const rows = await prisma.caseStudy.findMany({
      orderBy: { sortOrder: "asc" },
      include: { sections: { orderBy: { sortOrder: "asc" } } },
    });
    if (rows.length === 0) return staticCaseStudies;
    return rows.map((row) => ({
      slug: row.slug,
      index: row.index,
      title: row.title,
      tagline: row.tagline,
      industry: row.industry,
      type: row.type,
      company: row.company,
      role: row.role,
      tools: row.tools,
      year: row.year,
      duration: row.duration,
      impact: row.impact,
      summary: row.summary,
      featured: row.featured,
      accent: row.accent,
      hasDetail: row.hasDetail,
      href: row.href ?? undefined,
      hrefLabel: row.hrefLabel ?? undefined,
      cover: row.cover ?? undefined,
      sections: row.sections.map((s) => ({
        heading: s.heading,
        paragraphs: s.paragraphs,
        bullets: s.bullets.length > 0 ? s.bullets : undefined,
        metric:
          s.metricValue && s.metricLabel
            ? { value: s.metricValue, label: s.metricLabel }
            : undefined,
      })),
    }));
  } catch {
    return staticCaseStudies;
  }
}

export async function getCaseStudy(
  slug: string,
): Promise<CaseStudy | null> {
  const all = await getCaseStudies();
  return all.find((c) => c.slug === slug) ?? null;
}

export async function getServices(): Promise<Service[]> {
  try {
    const rows = await prisma.service.findMany({
      orderBy: { sortOrder: "asc" },
    });
    if (rows.length === 0) return staticServices;
    return rows.map((row) => ({
      index: row.index,
      title: row.title,
      description: row.description,
      points: row.points,
    }));
  } catch {
    return staticServices;
  }
}

export async function getTimeline(): Promise<TimelineEntry[]> {
  try {
    const rows = await prisma.timelineEntry.findMany({
      orderBy: { sortOrder: "asc" },
    });
    if (rows.length === 0) return staticTimeline;
    return rows.map((row) => ({
      role: row.role,
      company: row.company,
      period: row.period,
      location: row.location,
      description: row.description,
      highlights: row.highlights,
    }));
  } catch {
    return staticTimeline;
  }
}

export async function getSkills(): Promise<string[]> {
  try {
    const rows = await prisma.skill.findMany({
      orderBy: { name: "asc" },
    });
    if (rows.length === 0) return staticSkills;
    return rows.map((row) => row.name);
  } catch {
    return staticSkills;
  }
}

export async function getCertifications(): Promise<string[]> {
  try {
    const rows = await prisma.certification.findMany({
      orderBy: { name: "asc" },
    });
    if (rows.length === 0) return staticCertifications;
    return rows.map((row) => row.name);
  } catch {
    return staticCertifications;
  }
}

export async function getEducation(): Promise<Education[]> {
  try {
    const rows = await prisma.education.findMany();
    if (rows.length === 0) return staticEducation;
    return rows.map((row) => ({
      degree: row.degree,
      school: row.school,
      year: row.year ?? undefined,
    }));
  } catch {
    return staticEducation;
  }
}

export async function getProjects(): Promise<{
  side: Project[];
  articles: Project[];
}> {
  try {
    const rows = await prisma.project.findMany({
      orderBy: { sortOrder: "asc" },
    });
    if (rows.length === 0) {
      return { side: staticSideProjects, articles };
    }
    const map = (row: { title: string; tagline: string; href: string | null; hrefLabel: string | null }): Project => ({
      title: row.title,
      tagline: row.tagline,
      href: row.href ?? undefined,
      hrefLabel: row.hrefLabel ?? undefined,
    });
    return {
      side: rows.filter((r) => r.kind === "side").map(map),
      articles: rows.filter((r) => r.kind === "article").map(map),
    };
  } catch {
    return { side: staticSideProjects, articles };
  }
}

export async function getMetrics(): Promise<Metric[]> {
  try {
    const rows = await prisma.metric.findMany({
      orderBy: { sortOrder: "asc" },
    });
    if (rows.length === 0) return staticMetrics;
    return rows.map((row) => ({ value: row.value, label: row.label }));
  } catch {
    return staticMetrics;
  }
}

export async function getProfile(): Promise<Profile> {
  try {
    const rows = await prisma.profile.findMany();
    if (rows.length === 0) return staticProfile;
    const row = rows[0];
    return {
      name: row.name,
      tagline: row.tagline,
      role: row.role,
      location: row.location,
      email: row.email,
      phone: row.phone,
      calendly: row.calendly,
      cvUrl: row.cvUrl,
      linkedin: row.linkedin,
      medium: row.medium,
      bio: row.bio,
    };
  } catch {
    return staticProfile;
  }
}

export async function createContactMessage(input: {
  name: string;
  email: string;
  message: string;
}): Promise<{ ok: boolean }> {
  await prisma.contactMessage.create({ data: input });
  return { ok: true };
}

export async function listContactMessages(): Promise<
  { name: string; email: string; message: string; createdAt: Date }[]
> {
  const rows = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });
  return rows.map((r) => ({
    name: r.name,
    email: r.email,
    message: r.message,
    createdAt: r.createdAt,
  }));
}
