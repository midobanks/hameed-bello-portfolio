import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { getProfile, getProjects } from "@/lib/repository";
import { Button } from "@/components/site/Button";
import { Icon } from "@/components/site/Icon";
import { Reveal } from "@/components/site/Reveal";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Writing on Medium plus side projects — ZakahNisab, SortingHero, KinderVest and experiments in product, design and AI.",
};

const projectThumbs: Record<string, string> = {
  ZakahNisab: "/images/projects/zakahnisab.png",
  SortingHero: "/images/projects/sortinghero.png",
  KinderVest: "/images/projects/kindervest.png",
  "Shift-Planning Tool": "/images/projects/shiftplan.png",
};

const fallbackThumb = "/images/projects/zakahnisab.png";

export default async function PlaygroundPage() {
  const [projects, profile] = await Promise.all([
    getProjects(),
    getProfile(),
  ]);
  const { side, articles } = projects;

  return (
    <>
      <section className="page-top">
        <div className="wrap page-intro">
          <Reveal>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <i aria-hidden="true">/</i>
              <span>Playground</span>
            </nav>
          </Reveal>
          <Reveal delay={0.04}>
            <span className="eyebrow">
              <span
                className="dot"
                style={{ "--d": "#98DB13" } as CSSProperties}
              />
              Playground
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="page-title">
              Ideas I couldn&apos;t leave alone.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="page-sub">
              Side projects and long-form thinking — some of this becomes
              products, and some of it becomes better questions.
            </p>
          </Reveal>
          <Reveal delay={0.16} className="page-actions">
            <Button href={profile.medium} external>
              Read on Medium
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="wrap pg-page">
        <div className="sec-head center-y">
          <Reveal className="eyebrow-block">
            <span className="eyebrow">
              <span
                className="dot"
                style={{ "--d": "#0C64DF" } as CSSProperties}
              />
              Side projects
            </span>
            <h2 className="h32">
              Built out of <span className="fade">curiosity.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="head-r">
            <p className="body16">
              Decks, PRDs and tools that started as questions — about
              recycling, financial literacy, operations and how AI changes the
              way products get made.
            </p>
          </Reveal>
        </div>

        <div className="proj-grid">
          {side.map((project, i) => {
            const thumb = projectThumbs[project.title] ?? fallbackThumb;
            const isInternal = !project.href && project.title === "ZakahNisab";
            const isExternal = Boolean(project.href);

            const inner = (
              <>
                <div className="proj-img">
                  <Image
                    src={thumb}
                    alt={`${project.title} thumbnail`}
                    fill
                    sizes="(max-width: 767px) 100vw, 540px"
                  />
                </div>
                <div className="proj-body">
                  <h3>{project.title}</h3>
                  <p>{project.tagline}</p>
                  <span
                    className={`proj-link ${isInternal || isExternal ? "" : "flat"}`}
                  >
                    {isInternal
                      ? "Read the case study"
                      : isExternal
                        ? project.hrefLabel ?? "Open project"
                        : "Internal exploration"}
                    <Icon
                      name={
                        isInternal
                          ? "arrow-right"
                          : isExternal
                            ? "arrow-up-right"
                            : "eye"
                      }
                    />
                  </span>
                </div>
              </>
            );

            return (
              <Reveal key={project.title} delay={0.05 * (i % 2)}>
                {isInternal ? (
                  <Link href="/work/zakahnisab" className="proj">
                    {inner}
                  </Link>
                ) : isExternal ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="proj"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="proj">{inner}</div>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="wrap writing-sec">
        <div className="sec-head center-y">
          <Reveal className="eyebrow-block">
            <span className="eyebrow">
              <span
                className="dot"
                style={{ "--d": "#FA00DD" } as CSSProperties}
              />
              Writing
            </span>
            <h2 className="h32">
              Thinking out loud <span className="fade">on Medium.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="head-r">
            <p className="body16">
              Case studies, teardowns and PRD walkthroughs — the reasoning
              behind decisions, written down so the thinking can be reused.
            </p>
            <Button href={profile.medium} variant="ghost" small external>
              Visit my Medium
            </Button>
          </Reveal>
        </div>

        <div className="wlist">
          {articles.map((article, i) => (
            <Reveal key={article.title} delay={0.03 * i}>
              <a
                href={article.href}
                target="_blank"
                rel="noopener noreferrer"
                className="wrow"
              >
                <span className="wrow-n">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{article.title}</h3>
                  <small>{article.tagline}</small>
                </div>
                <span className="wrow-go" aria-hidden="true">
                  <Icon name="arrow-up-right" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
