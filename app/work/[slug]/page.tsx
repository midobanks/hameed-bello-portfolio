import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { getCaseStudies } from "@/lib/repository";
import { coverArt } from "@/lib/media";
import { Button } from "@/components/site/Button";
import { CaseProgress } from "@/components/site/CaseProgress";
import { Icon } from "@/components/site/Icon";
import { Reveal } from "@/components/site/Reveal";
import { ShareButton } from "@/components/site/ShareButton";

export const revalidate = 60;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  return studies.filter((c) => c.hasDetail).map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const studies = await getCaseStudies();
  const study = studies.find((c) => c.slug === slug);
  if (!study) return { title: "Work" };
  return {
    title: study.title,
    description: study.tagline,
    openGraph: {
      title: `${study.title} — Hameed Bello`,
      description: study.tagline,
      images: study.cover ? [study.cover] : undefined,
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const studies = await getCaseStudies();
  const study = studies.find((c) => c.slug === slug);
  if (!study) notFound();

  if (!study.hasDetail) {
    if (study.href) redirect(study.href);
    notFound();
  }

  const all = studies.filter((c) => c.hasDetail);
  const currentIndex = all.findIndex((c) => c.slug === slug);
  const next = all[(currentIndex + 1) % all.length] ?? study;

  const meta = [
    { label: "Client", value: study.company },
    { label: "Role", value: study.role },
    { label: "Industry", value: study.industry },
    { label: "Year", value: study.year },
    { label: "Timeline", value: study.duration },
    { label: "Stack", value: study.tools.join(", ") },
  ];

  const accent = study.accent ? "#FA00DD" : "#00ABFA";

  return (
    <>
      <CaseProgress />
      <article className="case-page">
        <div className="cs">
          <div className="cs-wrap">
            <div className="cs-hero">
              <Reveal>
                <nav className="crumbs" aria-label="Breadcrumb">
                  <Link href="/">Home</Link>
                  <i aria-hidden="true">/</i>
                  <Link href="/work">Work</Link>
                  <i aria-hidden="true">/</i>
                  <span>{study.title}</span>
                </nav>
              </Reveal>
              <Reveal delay={0.04}>
                <span className="eyebrow">
                  <span
                    className="dot"
                    style={{ "--d": accent } as CSSProperties}
                  />
                  {study.type}
                </span>
                <h1 className="cs-title">{study.title}</h1>
                <p className="cs-sub">{study.tagline}</p>
                <div className="cs-actions">
                  <ShareButton
                    title={study.title}
                    text={study.tagline}
                    image={study.cover}
                  />
                  <Button href="/contact" variant="ghost">
                    Discuss a similar challenge
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>

          {study.cover ? (
            <Reveal>
              <figure className="cs-cover">
                <Image
                  src={coverArt(study.cover) ?? study.cover}
                  alt={`${study.title} case study cover`}
                  fill
                  priority
                  sizes="(max-width: 900px) 100vw, 1320px"
                />
              </figure>
            </Reveal>
          ) : null}

          <div className="cs-wrap">
            <Reveal>
              <p className="cs-summary">{study.summary}</p>
            </Reveal>

            <Reveal delay={0.05}>
              <dl className="cs-meta">
                {meta.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {study.sections?.map((section, i) => (
              <Reveal key={section.heading} className="cs-sec">
                <div className="cs-sec-k">
                  <span>
                    {String(i + 1).padStart(2, "0")} — {study.type}
                  </span>
                  <h2>{section.heading}</h2>
                </div>
                <div className="cs-sec-main">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="cs-p">
                      {paragraph}
                    </p>
                  ))}
                  {section.bullets?.length ? (
                    <ul className="cs-bullets">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  ) : null}
                  {section.metric ? (
                    <div className="cs-metric">
                      <strong>{section.metric.value}</strong>
                      <span>{section.metric.label}</span>
                    </div>
                  ) : null}
                </div>
              </Reveal>
            ))}

            <Reveal>
              <Link href={`/work/${next.slug}`} className="cs-next">
                <div>
                  <span className="cs-next-k">Next case study</span>
                  <h2>{next.title}</h2>
                </div>
                <span className="cs-next-a">
                  Read case study
                  <span className="circ" aria-hidden="true">
                    <Icon name="arrow-right" />
                  </span>
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </article>
    </>
  );
}
