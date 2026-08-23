import type { Metadata } from "next";
import Image from "next/image";
import { getProfile, getServices } from "@/lib/repository";
import { Reveal } from "@/components/Reveal";
import { PillButton } from "@/components/PillButton";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Services",
  description:
    "Product development, UX expertise, stakeholder management and data-driven decision making — how I drive product success through strategy and execution.",
};

export default async function ServicesPage() {
  const [services, profile] = await Promise.all([
    getServices(),
    getProfile(),
  ]);

  const serviceImages = [
    "/images/services/01-product-development.png",
    "/images/services/02-ux-expertise.png",
    "/images/services/03-communication.png",
    "/images/services/04-data-driven.png",
  ];

  return (
    <>
      <section className="px-5 pb-10 pt-16 sm:px-6 md:pt-24">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <span className="inline-flex rounded-[12px] bg-ember px-2 py-0.5 text-[12px] font-medium text-snow">
              Services
            </span>
            <h1 className="text-heading-lg mt-4 text-ink md:max-w-3xl">
              Strategies that make your product stronger and get you closer to
              your goals
            </h1>
            <p className="mt-5 max-w-2xl text-body-lg text-fog">
              By improving your product strategy, process and brand positioning,
              I delve deep into your product&apos;s goals, mission and marketing
              efforts to help you grow.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-6">
        <div className="mx-auto max-w-[1200px] space-y-5">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={0.04 * i}>
              <div className="rounded-[36px] border border-cloud bg-snow p-7 md:grid md:grid-cols-12 md:gap-8 md:p-9">
                <div className="md:col-span-3">
                  <div className="relative aspect-square max-w-[220px] overflow-hidden rounded-[24px]">
                    <Image
                      src={serviceImages[i]}
                      alt=""
                      fill
                      sizes="220px"
                      className="object-cover"
                    />
                  </div>
                </div>
                <div className="mt-6 md:col-span-3 md:mt-0">
                  <span className="rounded-[12px] bg-paper px-2 py-0.5 text-[13px] text-iron">
                    {service.index}
                  </span>
                  <h2 className="text-heading-sm mt-3 text-ink">
                    {service.title}
                  </h2>
                </div>
                <div className="mt-5 md:col-span-3 md:mt-0">
                  <p className="text-body-lg text-fog">{service.description}</p>
                </div>
                <ul className="mt-5 space-y-2.5 md:col-span-3 md:mt-0">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 text-[14px] leading-[1.6] text-graphite"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-5 py-20 sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <div className="flex flex-col gap-8 rounded-[36px] bg-slate p-8 md:flex-row md:items-center md:justify-between md:p-12">
              <div>
                <span className="inline-flex rounded-[12px] bg-ember px-2 py-0.5 text-[12px] font-medium text-snow">
                  Let&apos;s work together
                </span>
                <h2 className="text-heading mt-5 text-snow">
                  Driving product success
                </h2>
                <p className="mt-3 max-w-xl text-[15px] leading-[1.6] text-white/70">
                  Through strategy and execution. If there&apos;s a way to make
                  it better or faster, I&apos;ll find it — and then simplify
                  it.
                </p>
              </div>
              <PillButton href={profile.calendly} variant="onDark" external className="shrink-0">
                Book a 30-min call
              </PillButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
