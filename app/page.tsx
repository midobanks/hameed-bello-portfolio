import Image from "next/image";
import Link from "next/link";
import { getCaseStudies, getMetrics, getProfile } from "@/lib/repository";
import { Reveal } from "@/components/Reveal";
import { SectionHeadline } from "@/components/SectionHeadline";
import { MetricBlock } from "@/components/MetricBlock";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { LocationBadge } from "@/components/LocationBadge";
import { PillButton } from "@/components/PillButton";
import { ArrowIcon } from "@/components/ArrowIcon";

export const revalidate = 60;

export default async function Home() {
  const caseStudies = await getCaseStudies();
  const metrics = await getMetrics();
  const profile = await getProfile();
  const flagship = caseStudies.find((c) => c.slug === "zakahnisab");
  const featured = caseStudies.filter((c) => c.featured).slice(0, 6);

  return (
    <>
      {/* ---- Hero ---- */}
      <section className="px-5 pb-20 pt-16 sm:px-6 md:pt-24">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-[12px] bg-ember px-2 py-0.5 text-[12px] font-medium text-snow">
                  Product Manager &amp; Designer
                </span>
                <LocationBadge />
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h1 className="text-display mt-6 text-ink">
                I turn operational chaos into simple, shipping products.
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="text-body-lg mt-6 max-w-xl text-steel">
                Whichever challenge your product faces, I can drive it to
                success. Strategy, UX, AI-native building and hard-won
                operations experience — Hannover, Germany.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <PillButton href={profile.calendly} external>
                  Book a 30-min call
                </PillButton>
                <PillButton href="/work" variant="ghost">
                  View selected work
                </PillButton>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="relative">
              <div className="relative overflow-hidden rounded-[36px] border border-cloud bg-snow p-3">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[28px]">
                  <Image
                    src="/images/hero/portrait-1.webp"
                    alt="Portrait of Hameed Bello"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
              <span className="absolute -top-3 right-6 rounded-[10000px] bg-ink px-4 py-2 text-[13px] text-snow">
                Open to roles · 2026
              </span>
              <span className="absolute -bottom-3 left-6 inline-flex items-center gap-2 rounded-[10000px] border border-cloud bg-snow px-4 py-2 text-[13px] text-graphite">
                <span className="h-2 w-2 rounded-full bg-ember" />
                {profile.role}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---- Positioning ---- */}
      <section className="px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <p className="text-caption font-medium text-fog">Positioning</p>
            <SectionHeadline className="mt-4 md:max-w-4xl">
              Whichever challenge your product faces, I can drive it to
              success.
            </SectionHeadline>
          </Reveal>

          <div className="mt-10 grid gap-10 md:grid-cols-3">
            <Reveal delay={0.05}>
              <p className="text-body-lg text-fog">
                I combine product strategy with a UX foundation, frontline
                logistics experience and hands-on technical fluency — so the
                product, the process and the positioning all get stronger.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-body-lg text-fog">
                I optimize like it&apos;s a sport. If there&apos;s a way to
                make it better or faster, I&apos;ll find it — then simplify
                it.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-body-lg text-fog">
                I work with product metrics, numbers and hard facts — not
                guesses. Data tells me what&apos;s working and what needs to
                improve.
              </p>
            </Reveal>
          </div>

          <Reveal className="mt-10">
            <Link
              href="/about"
              className="group inline-flex items-center gap-2 text-[14px] font-medium text-ink"
            >
              Learn more about Hameed
              <ArrowIcon className="h-4 w-4 text-iron transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ---- Flagship (dark feature block) ---- */}
      {flagship && (
        <section className="px-5 py-10 sm:px-6">
          <div className="mx-auto max-w-[1200px]">
            <Reveal>
              <div className="grid items-center gap-10 rounded-[36px] bg-slate p-8 md:grid-cols-2 md:p-12">
                <div>
                  <span className="inline-flex rounded-[12px] bg-ember px-2 py-0.5 text-[12px] font-medium text-snow">
                    Flagship · {flagship.type}
                  </span>
                  <h2 className="text-heading mt-5 text-snow">
                    {flagship.title}
                  </h2>
                  <p className="mt-4 max-w-xl text-[18px] leading-[1.45] text-white/80">
                    {flagship.tagline}
                  </p>
                  <p className="mt-4 max-w-lg text-[15px] leading-[1.6] text-white/60">
                    {flagship.summary}
                  </p>
                  <div className="mt-8">
                    <PillButton href={`/work/${flagship.slug}`} variant="onDark">
                      Read the case study
                      <ArrowIcon className="h-4 w-4" />
                    </PillButton>
                  </div>
                </div>
                {flagship.cover && (
                  <div className="relative aspect-[16/10] overflow-hidden rounded-[24px]">
                    <Image
                      src={flagship.cover}
                      alt={`${flagship.title} case study cover`}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ---- Selected work ---- */}
      <section className="px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="text-caption font-medium text-fog">
                  Selected work
                </p>
                <SectionHeadline className="mt-4">
                  Recent projects
                </SectionHeadline>
              </div>
              <PillButton href="/work" variant="neutral">
                All work
              </PillButton>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((study, i) => (
              <Reveal key={study.slug} delay={0.05 * (i % 3)}>
                <CaseStudyCard study={study} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- Metrics ---- */}
      <section className="px-5 py-10 sm:px-6">
        <div className="mx-auto max-w-[1200px] rounded-[36px] border border-cloud bg-snow p-8 md:p-12">
          <Reveal>
            <p className="text-caption font-medium text-fog">
              Evidence, not opinions
            </p>
          </Reveal>
          <div className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m, i) => (
              <Reveal key={m.label} delay={0.05 * i}>
                <MetricBlock value={m.value} label={m.label} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---- How I work ---- */}
      <section className="px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <p className="text-caption font-medium text-fog">How I work</p>
            <SectionHeadline className="mt-4 md:max-w-2xl">
              Strategy → execution, with data at the centre
            </SectionHeadline>
          </Reveal>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {[
              {
                icon: "/images/icons/strategy.png",
                title: "Product development",
                body: "Define the vision and strategy aligned with business goals, then roadmap and prioritise with a user-centered mindset.",
              },
              {
                icon: "/images/icons/design.png",
                title: "UX & design expertise",
                body: "Research, wireframe, prototype and ship interfaces that are intuitive, accessible and exceed customer expectations.",
              },
              {
                icon: "/images/icons/data.png",
                title: "Measure & iterate",
                body: "Run experiments and A/B tests, read the metrics, and iterate. Products get better because they're driven by evidence.",
              },
            ].map((item, i) => (
              <Reveal key={item.title} delay={0.05 * i}>
                <div className="flex h-full flex-col rounded-[36px] border border-cloud bg-snow p-7">
                  <div className="flex items-center justify-between">
                    <Image
                      src={item.icon}
                      alt=""
                      width={56}
                      height={56}
                      className="rounded-[14px]"
                    />
                    <span className="rounded-[12px] bg-paper px-2 py-0.5 text-[13px] text-iron">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="text-subheading mt-6 text-ink">{item.title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-fog">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
