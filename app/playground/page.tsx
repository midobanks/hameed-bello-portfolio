import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProfile, getProjects } from "@/lib/repository";
import { Reveal } from "@/components/Reveal";
import { PillButton } from "@/components/PillButton";
import { ArrowIcon } from "@/components/ArrowIcon";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Playground",
  description:
    "Writing on Medium plus side projects — ZakahNisab, SortingHero, KinderVest and more experiments.",
};

export default async function PlaygroundPage() {
  const [projects, profile] = await Promise.all([
    getProjects(),
    getProfile(),
  ]);
  const { side, articles } = projects;
  const projectThumbs = [
    "/images/projects/zakahnisab.png",
    "/images/projects/sortinghero.png",
    "/images/projects/kindervest.png",
    "/images/projects/shiftplan.png",
  ];

  return (
    <>
      <section className="px-5 pb-10 pt-16 sm:px-6 md:pt-24">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <span className="inline-flex rounded-[12px] bg-ember px-2 py-0.5 text-[12px] font-medium text-snow">
              Playground
            </span>
            <h1 className="text-heading-lg mt-4 text-ink">
              Writing &amp; side projects
            </h1>
            <p className="mt-5 max-w-2xl text-body-lg text-fog">
              Ideas, experiments and long-form thinking. Some of this becomes
              products; some of it becomes better questions.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <p className="text-caption font-medium text-fog">Side projects</p>
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {side.map((project, i) => (
              <Reveal key={project.title} delay={0.05 * (i % 2)}>
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col overflow-hidden rounded-[36px] border border-cloud bg-snow transition-colors hover:border-iron"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={projectThumbs[i] ?? projectThumbs[0]}
                        alt=""
                        fill
                        sizes="(min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <h2 className="text-subheading text-ink">{project.title}</h2>
                      <p className="mt-2 max-w-md text-[15px] leading-[1.6] text-fog">
                        {project.tagline}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-6">
                        <span className="rounded-[12px] bg-paper px-2 py-0.5 text-[13px] text-iron">
                          {project.hrefLabel}
                        </span>
                        <ArrowIcon className="h-4 w-4 text-ink transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>
                    </div>
                  </a>
                ) : (
                  <Link
                    href="/work/zakahnisab"
                    className="group flex h-full flex-col overflow-hidden rounded-[36px] bg-ink transition-colors hover:bg-graphite"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={projectThumbs[i] ?? projectThumbs[0]}
                        alt=""
                        fill
                        sizes="(min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-7">
                      <span className="inline-flex w-fit rounded-[12px] bg-ember px-2 py-0.5 text-[12px] font-medium text-snow">
                        Flagship · 0→1
                      </span>
                      <h2 className="text-subheading mt-4 text-snow">
                        {project.title}
                      </h2>
                      <p className="mt-2 max-w-md text-[15px] leading-[1.6] text-white/70">
                        {project.tagline}
                      </p>
                      <div className="mt-auto flex items-center justify-between pt-6">
                        <span className="rounded-[12px] bg-white/10 px-2 py-0.5 text-[13px] text-white/70">
                          Case study
                        </span>
                        <ArrowIcon className="h-4 w-4 text-snow transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>
                    </div>
                  </Link>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-caption font-medium text-fog">Writing</p>
                <h2 className="text-heading-lg mt-4 text-ink">On Medium</h2>
              </div>
              <PillButton href={profile.medium} variant="neutral" external>
                Visit my Medium
              </PillButton>
            </div>
          </Reveal>

          <div className="mt-8 overflow-hidden rounded-[36px] border border-cloud bg-snow">
            {articles.map((article, i) => (
              <Reveal key={article.title} delay={0.03 * i}>
                <a
                  href={article.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex flex-col gap-2 px-7 py-7 transition-colors hover:bg-paper md:flex-row md:items-center md:justify-between ${
                    i > 0 ? "border-t border-cloud" : ""
                  }`}
                >
                  <div className="max-w-2xl">
                    <h3 className="text-subheading text-ink transition-colors group-hover:text-graphite">
                      {article.title}
                    </h3>
                    <p className="mt-2 text-[13px] font-medium text-fog">
                      {article.tagline}
                    </p>
                  </div>
                  <ArrowIcon className="h-5 w-5 shrink-0 text-ink transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
