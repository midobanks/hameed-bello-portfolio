import type { Metadata } from "next";
import Image from "next/image";
import {
  getCertifications,
  getEducation,
  getProfile,
  getSkills,
  getTimeline,
} from "@/lib/repository";
import { Reveal } from "@/components/Reveal";
import { PillButton } from "@/components/PillButton";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About",
  description:
    "Hameed Bello is a Product Manager and Designer based in Germany — AI-native building, fintech, logistics and 0→1 product development.",
};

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
      {/* Header */}
      <section className="px-5 pb-10 pt-16 sm:px-6 md:pt-24">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <span className="inline-flex rounded-[12px] bg-ember px-2 py-0.5 text-[12px] font-medium text-snow">
              About
            </span>
            <h1 className="text-heading-lg mt-5 text-ink md:max-w-3xl">
              A product manager and designer delivering value with strategic
              design thinking
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Portrait + bio */}
      <section className="px-5 py-10 sm:px-6">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 md:grid-cols-2">
          <Reveal>
            <div className="overflow-hidden rounded-[36px] border border-cloud bg-snow p-3">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[28px]">
                <Image
                  src="/images/about/pics-1.webp"
                  alt="Portrait of Hameed Bello"
                  fill
                  priority
                  className="object-cover"
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              {profile.bio.map((paragraph, i) => (
                <p
                  key={paragraph}
                  className={`text-body-lg text-graphite ${
                    i === 0 ? "" : "mt-6"
                  }`}
                >
                  {paragraph}
                </p>
              ))}
              <p className="text-body-lg mt-6 text-fog">
                I built ZakahNisab 0→1 with an AI-native workflow, taught UX at
                ReDI School, and have walked the floor at Amazon, DHL and
                Picnic — so the operational reality of a product is never
                abstract to me.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <PillButton href={profile.cvUrl} external>
                  View CV
                </PillButton>
                <PillButton href={profile.linkedin} variant="ghost" external>
                  LinkedIn
                </PillButton>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Editorial gallery */}
      <section className="px-5 py-10 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <p className="text-caption font-medium text-fog">Gallery</p>
          </Reveal>
          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {["pics-2", "pics-3", "pics-4"].map((pic, i) => (
              <Reveal key={pic} delay={0.06 * i}>
                <div className="overflow-hidden rounded-[36px] border border-cloud bg-snow p-3">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
                    <Image
                      src={`/images/about/${pic}.png`}
                      alt={`Hameed Bello editorial photo ${i + 2}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <p className="text-caption font-medium text-fog">Experience</p>
            <h2 className="text-heading-lg mt-4 text-ink">The journey so far</h2>
          </Reveal>

          <div className="mt-12 border-l border-cloud pl-8 md:pl-12">
            {timeline.map((entry, i) => (
              <Reveal key={entry.company + entry.period} delay={0.03 * i}>
                <div className="relative pb-14 last:pb-0">
                  <span className="absolute -left-[37px] top-2 h-3 w-3 rounded-full bg-ember md:-left-[53px]" />
                  <p className="text-[13px] font-medium text-fog">
                    {entry.period} · {entry.location}
                  </p>
                  <h3 className="text-subheading mt-2 text-ink">
                    {entry.role}
                  </h3>
                  <p className="mt-0.5 text-[14px] font-medium text-iron">
                    {entry.company}
                  </p>
                  <p className="mt-3 max-w-2xl text-[15px] leading-[1.6] text-fog">
                    {entry.description}
                  </p>
                  <ul className="mt-4 max-w-2xl space-y-2">
                    {entry.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-3 text-[14px] leading-[1.6] text-graphite"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <p className="text-caption font-medium text-fog">Skills &amp; tools</p>
            <h2 className="text-heading-lg mt-4 text-ink">What I work with</h2>
          </Reveal>

          <Reveal className="mt-8">
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-[12px] border border-cloud bg-snow px-3 py-1.5 text-[13px] text-graphite"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Certifications + Education */}
      <section className="px-5 py-10 sm:px-6">
        <div className="mx-auto grid max-w-[1200px] gap-8 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-[36px] border border-cloud bg-snow p-8">
              <p className="text-caption font-medium text-fog">Certifications</p>
              <ul className="mt-6 space-y-4">
                {certifications.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-3 text-[15px] text-graphite"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-[36px] border border-cloud bg-snow p-8">
              <p className="text-caption font-medium text-fog">Education</p>
              <ul className="mt-6 space-y-5">
                {education.map((e) => (
                  <li key={e.degree} className="rounded-[24px] bg-paper p-5">
                    <p className="text-subheading text-ink">{e.degree}</p>
                    <p className="mt-1 text-[13px] font-medium text-fog">
                      {e.school}
                      {e.year && ` · ${e.year}`}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Testimonial (dark block) */}
      <section className="px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <div className="rounded-[36px] bg-slate p-8 text-center md:p-16">
              <span className="inline-flex rounded-[12px] bg-ember px-2 py-0.5 text-[12px] font-medium text-snow">
                Client feedback
              </span>
              <blockquote className="mx-auto mt-8 max-w-3xl">
                <p className="text-heading text-snow">
                  &ldquo;Our new website increased our users&apos; confidence
                  in our new product and led to high conversions.&rdquo;
                </p>
                <footer className="mt-6 text-[14px] font-medium text-white/60">
                  Gavin Pringle — CEO &amp; Founder, JAKAPA
                </footer>
              </blockquote>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
