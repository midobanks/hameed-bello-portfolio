"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const nav = [
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/playground", label: "Playground" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-colors ${
          scrolled || open ? "border-cloud bg-snow" : "border-transparent bg-snow/80 backdrop-blur-md"
        }`}
      >
        <nav className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-4 sm:px-6">
          <Link
            href="/"
            onClick={close}
            className="text-[15px] font-semibold tracking-tight text-ink"
            aria-label="Hameed Bello — home"
          >
            © Hameed Bello
          </Link>

          <div className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-[12px] px-3 py-2 text-[14px] transition-colors ${
                  pathname === item.href
                    ? "bg-paper font-medium text-ink"
                    : "text-graphite hover:bg-paper hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="https://calendly.com/midobanks/30min"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden rounded-[10000px] bg-ink px-5 py-2.5 text-[14px] text-snow transition-colors hover:bg-graphite md:inline-flex"
            >
              Book a call
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="rounded-[12px] px-3 py-2 text-[14px] text-ink hover:bg-paper md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-snow px-5 pb-10 pt-28 md:hidden"
        >
          <nav className="flex flex-col gap-2">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={close}
                className={`rounded-[14px] px-4 py-3 text-[28px] font-semibold tracking-tight transition-colors ${
                  pathname === item.href
                    ? "bg-paper text-ink"
                    : "text-graphite hover:bg-paper"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="https://calendly.com/midobanks/30min"
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
            className="rounded-[10000px] bg-ink px-5 py-3 text-center text-[14px] text-snow"
          >
            Book a call
          </Link>
        </div>
      )}
    </>
  );
}
