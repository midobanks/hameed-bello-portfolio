import Link from "next/link";
import { getProfile } from "@/lib/repository";

const routes = [
  { href: "/work", label: "All work" },
  { href: "/playground", label: "Playground" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export async function Footer() {
  const profile = await getProfile();

  return (
    <footer className="fx-sign">
      <div className="wrap fb-bar">
        <p>© 2026 Hameed Bello</p>
        <p className="fb-links">
          {routes.map((r) => (
            <Link key={r.href} href={r.href}>
              {r.label}
            </Link>
          ))}
        </p>
        <p className="fb-social">
          <a href={profile.calendly} target="_blank" rel="noopener noreferrer">
            Book a call
          </a>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.medium} target="_blank" rel="noopener noreferrer">
            Medium
          </a>
        </p>
      </div>
    </footer>
  );
}
