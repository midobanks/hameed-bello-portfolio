import type { Metadata } from "next";
import { getProfile } from "@/lib/repository";
import { Reveal } from "@/components/Reveal";
import { PillButton } from "@/components/PillButton";
import { ArrowIcon } from "@/components/ArrowIcon";
import { ContactForm } from "@/components/ContactForm";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Hameed Bello — book a 30-minute call, send an email, or connect on LinkedIn.",
};

export default async function ContactPage() {
  const profile = await getProfile();

  const channels = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    {
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
    },
    { label: "LinkedIn", value: "/in/bholamide", href: profile.linkedin },
    { label: "Book a call", value: "Calendly · 30 min", href: profile.calendly },
  ];

  return (
    <>
      <section className="px-5 pb-10 pt-16 sm:px-6 md:pt-24">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <span className="inline-flex rounded-[12px] bg-ember px-2 py-0.5 text-[12px] font-medium text-snow">
              Contact
            </span>
            <h1 className="text-heading-lg mt-4 text-ink">
              Let&apos;s build something great
            </h1>
            <p className="mt-5 max-w-2xl text-body-lg text-fog">
              Whether you&apos;re launching a product, fixing one that&apos;s
              stuck, or want to talk strategy — I&apos;d love to hear from you.
            </p>
          </Reveal>

          <Reveal delay={0.05} className="mt-10">
            <a href={`mailto:${profile.email}`} className="group inline-block max-w-full">
              <span className="text-heading break-all text-ink underline decoration-cloud decoration-2 underline-offset-8 transition-colors group-hover:decoration-ember">
                {profile.email}
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      <section className="px-5 py-10 sm:px-6">
        <div className="mx-auto grid max-w-[1200px] gap-10 lg:grid-cols-2">
          <div className="space-y-5">
            <Reveal>
              <div className="rounded-[36px] border border-cloud bg-snow p-8">
                <p className="text-caption font-medium text-fog">Direct</p>
                <ul className="mt-6 space-y-5">
                  {channels.map((channel) => (
                    <li
                      key={channel.label}
                      className="flex items-center justify-between rounded-[24px] bg-paper px-5 py-4"
                    >
                      <div>
                        <p className="text-caption font-medium text-fog">
                          {channel.label}
                        </p>
                        <p className="mt-1 text-[15px] font-medium text-ink">
                          {channel.value}
                        </p>
                      </div>
                      <a
                        href={channel.href}
                        target={channel.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        aria-label={`${channel.label} — ${channel.value}`}
                        className="rounded-[12px] border border-cloud bg-snow p-2.5 text-ink transition-colors hover:border-iron"
                      >
                        <ArrowIcon className="h-4 w-4" />
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <PillButton href={profile.calendly} external>
                    Book a 30-min call
                  </PillButton>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-[36px] border border-cloud bg-snow p-8">
              <p className="text-caption font-medium text-fog">
                Or send a message
              </p>
              <div className="mt-6">
                <ContactForm email={profile.email} />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
