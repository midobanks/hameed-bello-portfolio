import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  getCertifications,
  getEducation,
  getProfile,
  getSkills,
  getTimeline,
} from "@/lib/repository";
import { aboutCare, aboutFacts } from "@/lib/site";
import { Button } from "@/components/site/Button";
import { Reveal } from "@/components/site/Reveal";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About",
  description:
    "Hameed Bello is a Product Manager and Designer based in Hannover, Germany — turning operational complexity into shipped products with strategy, UX and an AI-native build workflow.",
};

const gallery = [
  {
    src: "/images/about/pics-2.png",
    alt: "Hameed Bello editorial portrait 2",
  },
  {
    src: "/images/about/pics-3.png",
    alt: "Hameed Bello editorial portrait 3",
  },
  {
    src: "/images/about/pics-4.png",
    alt: "Hameed Bello editorial portrait 4",
  },
];

export default async function AboutPage() {
  const [timeline, skills, certifications, education, profile] =
    await Promise.all([
      getTimeline(),
      getSkills(),
      getCertifications(),
      getEducation(),
      getProfile(),
    ]);

  return (
    <>
      <section className="ab">
        <div className="wrap ab-hero">
          <Reveal>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <i aria-hidden="true">/</i>
              <span>About</span>
            </nav>
          </Reveal>
          <Reveal delay={0.04}>
            <span className="eyebrow">
              <span
                className="dot"
                style={{ "--d": "#FA0000" } as CSSProperties}
              />
              About Hameed
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="ab-h">
              A product mind, a designer&apos;s eye and a builder&apos;s hands.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="ab-sub">
              I&apos;m {profile.name}, a {profile.role} in {profile.location}. I
              turn complex operational problems into products people actually
              use — and build the next ones myself with an AI-native workflow.
            </p>
          </Reveal>
          <Reveal delay={0.16} className="page-actions">
            <Button href={profile.calendly} external>
              Book a 30-min call
            </Button>
            <Button href="/work" variant="ghost">
              See selected work
            </Button>
          </Reveal>
        </div>

        <div className="wrap ab-me">
          <div className="me-grid">
            <Reveal>
              <div className="me-photo">
                <Image
                  src="/images/about/pics-1.webp"
                  alt="Portrait of Hameed Bello"
                  fill
                  priority
                  sizes="(max-width: 1000px) 520px, 440px"
                />
              </div>
            </Reveal>

            <Reveal delay={0.08} className="me-copy">
              {profile.bio.map((paragraph) => (
                <p key={paragraph} className="bio-p">
                  {paragraph}
                </p>
              ))}
              <p className="bio-p">
                I built ZakahNisab 0→1 with an AI-native workflow, taught UX at
                ReDI School, and have walked the floor at Amazon, DHL and Picnic
                — so the operational reality of a product is never abstract to
                me.
              </p>

              <div className="me-actions">
                <Button href={profile.cvUrl} external>
                  View my CV
                </Button>
                <Button href={profile.linkedin} variant="ghost" external>
                  LinkedIn
                </Button>
              </div>

              <dl className="me-facts">
                {aboutFacts.map((fact) => (
                  <div key={fact.k} className="fact">
                    <dt>{fact.k}</dt>
                    <dd>{fact.v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="ab-gallery wrap" aria-label="Editorial gallery">
        {gallery.map((shot, i) => (
          <Reveal
            key={shot.src}
            as="figure"
            className="ag-item"
            delay={0.06 * i}
          >
            <Image
              src={shot.src}
              alt={shot.alt}
              fill
              sizes="(max-width: 767px) 50vw, 33vw"
            />
          </Reveal>
        ))}
      </section>

      <section className="exp-sec">
        <div className="wrap">
          <div className="sec-head center-y">
            <Reveal className="eyebrow-block">
              <span className="eyebrow">
                <span
                  className="dot"
                  style={{ "--d": "#00ABFA" } as CSSProperties}
                />
                Experience
              </span>
              <h2 className="h32">
                The journey <span className="fade">so far.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="head-r">
              <p className="body16">
                Product, design and operations across FinTech, climate tech,
                logistics and high-volume fulfillment — always close to the
                people doing the work.
              </p>
            </Reveal>
          </div>

          <div className="xp">
            {timeline.map((entry, i) => (
              <Reveal key={entry.company + entry.period} delay={0.03 * i}>
                <div className="xp-row">
                  <div className="xp-when">
                    <span className="xp-dot" aria-hidden="true" />
                    <span>{entry.period}</span>
                    <small>{entry.location}</small>
                  </div>
                  <div className="xp-main">
                    <h3>{entry.role}</h3>
                    <p className="xp-co">{entry.company}</p>
                    <p className="xp-desc">{entry.description}</p>
                    <ul className="cred-list">
                      {entry.highlights.map((highlight) => (
                        <li key={highlight}>
                          <span className="dot" aria-hidden="true" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="care-sec">
        <div className="wrap">
          <Reveal>
            <div className="care-card card24">
              <div>
                <span className="eyebrow">
                  <span
                    className="dot"
                    style={{ "--d": "#98DB13" } as CSSProperties}
                  />
                  What I care about
                </span>
                <h2 className="h24">
                  Products should make the hard thing feel obvious.
                </h2>
                <div className="care-chips">
                  {aboutCare.map((item) => (
                    <span key={item} className="tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <p className="body16">
                  I&apos;m happiest where product strategy, UX and technical
                  reality meet — translating messy, high-stakes workflows into
                  interfaces that frontline teams and customers can trust.
                </p>
                <p className="body16">
                  That&apos;s why I stay hands-on: running discovery, writing
                  PRDs, designing the flow, then using AI-assisted development
                  to get a working product in front of real users sooner.
                </p>
                <div className="me-actions">
                  <Button href="/work" variant="ghost" small>
                    See it in the work
                  </Button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="cred-sec">
        <div className="wrap">
          <div className="sec-head center-y">
            <Reveal className="eyebrow-block">
              <span className="eyebrow">
                <span
                  className="dot"
                  style={{ "--d": "#FA00DD" } as CSSProperties}
                />
                Skills &amp; credentials
              </span>
              <h2 className="h32">
                The toolkit <span className="fade">behind the outcomes.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="head-r">
              <p className="body16">
                Tools are only useful when they shorten the distance between a
                problem and a shipped outcome. These are the ones I reach for.
              </p>
            </Reveal>
          </div>

          <div className="cred-grid">
            <Reveal className="cred-card wide card24">
              <h3 className="h24">Skills &amp; tools</h3>
              <div className="cred-tags">
                {skills.map((skill) => (
                  <span key={skill} className="tag">
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.05} className="cred-card card24">
              <h3 className="h24">Certifications</h3>
              <ul className="cred-list">
                {certifications.map((certification) => (
                  <li key={certification}>
                    <span className="dot" aria-hidden="true" />
                    <span>{certification}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="cred-card card24">
              <h3 className="h24">Education</h3>
              <div className="edu-list">
                {education.map((item) => (
                  <div key={item.degree} className="edu-item">
                    <b>{item.degree}</b>
                    <small>
                      {item.school}
                      {item.year ? ` · ${item.year}` : ""}
                    </small>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="ab-end">
        <div className="wrap ab-end-inner">
          <Reveal>
            <span className="eyebrow">
              <span
                className="dot"
                style={{ "--d": "#00ABFA" } as CSSProperties}
              />
              Next chapter
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h2>Want the full story — or a partner for the next one?</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              I&apos;m open to Product Manager, Technical PM and AI PM roles, as
              well as selective freelance product and design engagements.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="page-actions">
            <Button href={profile.calendly} external>
              Book a 30-min call
            </Button>
            <Button href="/contact" variant="ghost">
              Send a message
            </Button>
          </Reveal>
        </div>
      </section>
    </>
  );
}
