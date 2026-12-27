import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { getCaseStudies } from "@/lib/repository";
import { Button } from "@/components/site/Button";
import { Reveal } from "@/components/site/Reveal";
import { WorkIndex } from "@/components/site/WorkIndex";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected case studies across fintech, AI, logistics, mobility and more — PRDs, UX audits, teardowns and 0→1 product builds.",
};

export default async function WorkPage() {
  const studies = await getCaseStudies();

  return (
    <>
      <section className="page-top">
        <div className="wrap page-intro">
          <Reveal>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <i aria-hidden="true">/</i>
              <span>Work</span>
            </nav>
          </Reveal>
          <Reveal delay={0.04}>
            <span className="eyebrow">
              <span
                className="dot"
                style={{ "--d": "#00ABFA" } as CSSProperties}
              />
              Selected work
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="page-title">
              Work that moved a number, a flow or a team forward.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="page-sub">
              PRDs, UX audits, teardowns and 0→1 product builds — each one
              measured by the outcome it created, not the output it produced.
            </p>
          </Reveal>
          <Reveal delay={0.16} className="page-actions">
            <Button href="/contact">Start a conversation</Button>
            <Button href="/about" variant="ghost">
              More about me
            </Button>
          </Reveal>
        </div>
      </section>

      <section className="work-sec">
        <div className="wrap">
          <WorkIndex studies={studies} />
        </div>
      </section>
    </>
  );
}
