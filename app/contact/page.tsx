import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { getProfile } from "@/lib/repository";
import { Button } from "@/components/site/Button";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/site/Icon";
import { Reveal } from "@/components/site/Reveal";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Hameed Bello — book a 30-minute call, send an email, or connect on LinkedIn and Medium.",
};

export default async function ContactPage() {
  const profile = await getProfile();

  const channels = [
    {
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
      icon: "phone" as const,
    },
    {
      label: "LinkedIn",
      value: "/in/bholamide",
      href: profile.linkedin,
      icon: "linkedin" as const,
    },
    {
      label: "Book a call",
      value: "Calendly · 30 min",
      href: profile.calendly,
      icon: "arrow-up-right" as const,
    },
    {
      label: "Medium",
      value: "@bholamide",
      href: profile.medium,
      icon: "medium" as const,
    },
  ];

  return (
    <>
      <section className="page-top">
        <div className="wrap page-intro">
          <Reveal>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <i aria-hidden="true">/</i>
              <span>Contact</span>
            </nav>
          </Reveal>
          <Reveal delay={0.04}>
            <span className="eyebrow">
              <span
                className="dot"
                style={{ "--d": "#00ABFA" } as CSSProperties}
              />
              Contact
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="page-title">
              Let&apos;s build something that works.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="page-sub">
              Whether you&apos;re launching a product, fixing one that&apos;s
              stuck, or looking for a PM who can design and build — I&apos;d
              love to hear from you.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="wrap contact-sec">
        <div className="contact-grid">
          <Reveal>
            <div className="ct-card">
              <span className="eyebrow">
                <span
                  className="dot"
                  style={{ "--d": "#98DB13" } as CSSProperties}
                />
                Direct
              </span>
              <h2 className="ct-card-title">Prefer a direct line?</h2>
              <a className="ct-mail" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>

              <div className="ct-channels">
                {channels.map((channel) => {
                  const external = channel.href.startsWith("http");
                  return (
                    <a
                      key={channel.label}
                      className="ct-channel"
                      href={channel.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                    >
                      <span>
                        <small>{channel.label}</small>
                        <b>{channel.value}</b>
                      </span>
                      <span className="circ" aria-hidden="true">
                        <Icon name={channel.icon} />
                      </span>
                    </a>
                  );
                })}
              </div>

              <div className="me-actions">
                <Button href={profile.calendly} external>
                  Book a 30-min call
                </Button>
              </div>

              <p className="ct-note">
                <span className="dot" aria-hidden="true" />
                Usually replies within 24 hours · {profile.location} (CET)
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="ct-card">
              <span className="eyebrow">
                <span
                  className="dot"
                  style={{ "--d": "#FA00DD" } as CSSProperties}
                />
                Message
              </span>
              <h2 className="ct-card-title">
                Tell me what you&apos;re working on.
              </h2>
              <ContactForm email={profile.email} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
