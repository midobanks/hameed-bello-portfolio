import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { getProfile, getServices } from "@/lib/repository";
import { Button } from "@/components/site/Button";
import { ContactCta } from "@/components/site/ContactCta";
import { Reveal } from "@/components/site/Reveal";
import { ServiceList } from "@/components/site/ServicesAccordion";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Services",
  description:
    "Product development, UX/UI expertise, stakeholder management and data-driven decision making — how I help teams move from ambiguity to a shipped outcome.",
};

export default async function ServicesPage() {
  const [services, profile] = await Promise.all([
    getServices(),
    getProfile(),
  ]);

  return (
    <>
      <section className="page-top">
        <div className="wrap page-intro">
          <Reveal>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <i aria-hidden="true">/</i>
              <span>Services</span>
            </nav>
          </Reveal>
          <Reveal delay={0.04}>
            <span className="eyebrow">
              <span
                className="dot"
                style={{ "--d": "#FA00DD" } as CSSProperties}
              />
              Services
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="page-title">
              Strategy, design and build — without the handoff gap.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="page-sub">
              Four ways I help teams move from ambiguity to a shipped outcome.
              Open any item to see exactly what&apos;s included and how we can
              work together.
            </p>
          </Reveal>
          <Reveal delay={0.16} className="page-actions">
            <Button href={profile.calendly} external>
              Book a 30-min call
            </Button>
            <Button href="/work" variant="ghost">
              See the outcomes
            </Button>
          </Reveal>
        </div>
      </section>

      <section id="services" className="wrap svc-page">
        <ServiceList services={services} defaultOpen={0} />
      </section>

      <ContactCta profile={profile} />
    </>
  );
}
