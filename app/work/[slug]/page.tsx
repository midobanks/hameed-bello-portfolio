import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCaseStudies } from "@/lib/repository";
import { ArrowIcon } from "@/components/ArrowIcon";
import { Reveal } from "@/components/Reveal";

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
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const studies = await getCaseStudies();
  const study = studies.find((c) => c.slug === slug);
  if (!study) notFound();

  const all = studies.filter((c) => c.hasDetail);
  const currentIndex = all.findIndex((c) => c.slug === slug);
  const next = all[(currentIndex + 1) % all.length];

  return (
    <>
      <article className="px-5 pb-10 pt-12 sm:px-6 md:pt-16">
        <div className="mx-auto max-w-[1000px]">
          <Reveal>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-[14px] text-fog transition-colors hover:text-ink"
            >
              <ArrowIcon className="h-3 w-3 rotate-180 text-fog transition-transform group-hover:-translate-x-1 group-hover:translate-y-0" />
              Back to work
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-10 flex flex-wrap items-center gap-2">
              <span className="rounded-[12px] border border-cloud bg-snow px-2 py-0.5 text-[13px] text-graphite">
                {study.industry}
              </span>
              <span className="rounded-[12px] bg-paper px-2 py-0.5 text-[13px] text-iron">
                {study.type}
              </span>
              {study.accent && (
                <span className="rounded-[12px] bg-ember px-2 py-0.5 text-[12px] font-medium text-snow">
                  Featured
                </span>
              )}
            </div>
            <h1 className="text-heading-lg mt-5 text-ink">{study.title}</h1>
            <p className="mt-4 max-w-2xl text-body-lg text-fog">
              {study.tagline}
            </p>
          </Reveal>

          {study.cover && (
            <Reveal delay={0.1} className="mt-10">
              <div className="overflow-hidden rounded-[36px] border border-cloud bg-snow p-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[28px]">
                  <Image
                    src={study.cover}
                    alt={`${study.title} case study cover`}
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
            </Reveal>
          )}

          <Reveal delay={0.05}>
            <dl className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {[
                { label: "Company", value: study.company },
                { label: "Role", value: study.role },
                { label: "Year", value: study.year },
                { label: "Duration", value: study.duration },
                { label: "Tools", value: study.tools.join(", ") },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[24px] border border-cloud bg-snow p-5"
                >
                  <dt className="text-caption font-medium text-fog">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-[14px] leading-[1.5] text-graphite">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="mt-12 max-w-2xl">
              <p className="text-caption font-medium text-fog">Summary</p>
              <p className="text-body-lg mt-3 text-graphite">{study.summary}</p>
            </div>
          </Reveal>

          {study.sections?.map((section) => (
            <Reveal key={section.heading} className="mt-16">
              <div className="max-w-2xl">
                <h2 className="text-heading-sm text-ink">{section.heading}</h2>
                {section.paragraphs.map((p) => (
                  <p key={p} className="text-body-lg mt-5 text-fog">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-6 space-y-3">
                    {section.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 text-[15px] leading-[1.6] text-graphite"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {section.metric && (
                  <div className="mt-10 rounded-[36px] bg-slate p-8">
                    <span className="inline-flex rounded-[12px] bg-ember px-2 py-0.5 text-[12px] font-medium text-snow">
                      Outcome
                    </span>
                    <div className="mt-5 text-[40px] font-semibold leading-none tracking-tight text-snow md:text-[56px]">
                      {section.metric.value}
                    </div>
                    <p className="mt-3 max-w-md text-[15px] leading-[1.6] text-white/60">
                      {section.metric.label}
                    </p>
                  </div>
                )}
              </div>
            </Reveal>
          ))}

          <Reveal className="mt-16">
            <Link
              href={`/work/${next.slug}`}
              className="group flex items-center justify-between rounded-[36px] border border-cloud bg-snow p-7 transition-colors hover:border-iron md:p-8"
            >
              <div>
                <p className="text-caption font-medium text-fog">
                  Next case study
                </p>
                <p className="text-subheading mt-2 text-ink">{next.title}</p>
              </div>
              <ArrowIcon className="h-6 w-6 shrink-0 text-ink transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </Reveal>
        </div>
      </article>
    </>
  );
}
