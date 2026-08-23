import Link from "next/link";
import { PillButton } from "./PillButton";
import { ArrowIcon } from "./ArrowIcon";
import { getProfile } from "@/lib/repository";

const menu = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/playground", label: "Playground" },
  { href: "/contact", label: "Contact" },
];

export async function Footer() {
  const profile = await getProfile();

  const external = [
    { href: profile.cvUrl, label: "View CV" },
    { href: profile.medium, label: "Medium" },
    { href: profile.linkedin, label: "LinkedIn" },
    { href: `mailto:${profile.email}`, label: "Email" },
  ];

  return (
    <footer className="mt-20 border-t border-cloud px-5 pb-10 pt-20 sm:px-6">
      <div className="mx-auto max-w-[1200px]">
        <span className="inline-flex rounded-[12px] bg-ember px-2 py-0.5 text-[12px] font-medium text-snow">
          Let&apos;s chat
        </span>
        <div className="mt-6 flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <h2 className="text-heading-lg text-ink md:max-w-2xl">
            Give your product the PM it needs to scale
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <PillButton href={profile.calendly} variant="primary" external>
              Book a 30-min call
            </PillButton>
            <PillButton href={profile.cvUrl} variant="neutral" external>
              View CV
            </PillButton>
          </div>
        </div>

        <div className="mt-20 grid gap-12 border-t border-cloud pt-14 md:grid-cols-3">
          <div>
            <Link href="/" className="text-[15px] font-semibold tracking-tight text-ink">
              © Hameed Bello
            </Link>
            <p className="mt-4 max-w-xs text-[14px] leading-[1.6] text-fog">
              Turning ideas into impactful products with thoughtful design and
              strategic product development.
            </p>
          </div>

          <div>
            <p className="text-caption font-medium text-fog">Menu</p>
            <ul className="mt-4 space-y-2.5">
              {menu.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[14px] text-graphite transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-caption font-medium text-fog">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              {external.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-[14px] text-graphite transition-colors hover:text-ink"
                  >
                    {item.label}
                    <ArrowIcon className="h-3 w-3 text-fog transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-cloud pt-8 text-[13px] text-fog sm:flex-row sm:items-center sm:justify-between">
          <span>
            {profile.role} — {profile.location}
          </span>
          <span>Based in Germany · Working worldwide</span>
        </div>
      </div>
    </footer>
  );
}
