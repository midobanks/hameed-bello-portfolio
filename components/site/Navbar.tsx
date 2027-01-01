"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks } from "@/lib/site";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { SnowToggle } from "./SnowToggle";

function isActive(href: string, pathname: string) {
  if (href === "/about") return pathname === "/about";
  if (href === "/#work") return pathname.startsWith("/work");
  if (href === "/#services") return pathname === "/services";
  if (href === "/#contact") return pathname === "/contact";
  return false;
}

export function Navbar() {
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [openPath, setOpenPath] = useState("");
  const pathname = usePathname();
  const menuOpen = open && openPath === pathname;

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open || openPath === pathname) return;
    document.documentElement.classList.remove("menu-open");
    const id = requestAnimationFrame(() => setOpen(false));
    return () => cancelAnimationFrame(id);
  }, [open, openPath, pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        document.documentElement.classList.remove("menu-open");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function toggleTheme() {
    const next =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "light"
        : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* storage unavailable */
    }
  }

  function closeMenu() {
    setOpen(false);
    setOpenPath(pathname);
    document.documentElement.classList.remove("menu-open");
  }

  function toggleMenu() {
    const next = !menuOpen;
    setOpen(next);
    setOpenPath(pathname);
    document.documentElement.classList.toggle("menu-open", next);
  }

  return (
    <header className={`nav ${stuck ? "stuck" : ""} ${menuOpen ? "open" : ""}`}>
      <div className="nav-in">
        <Link
          href="/"
          className="brand"
          aria-label="Hameed Bello — home"
          onClick={closeMenu}
        >
          Hameed Bello
        </Link>

        <nav className="links" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={isActive(link.href, pathname) ? "on" : undefined}
              aria-current={isActive(link.href, pathname) ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-r">
          <div className="nav-tools">
            <button
              type="button"
              className="theme"
              onClick={toggleTheme}
              aria-label="Toggle light and dark mode"
              title="Toggle light / dark"
            >
              <span className="sun" aria-hidden="true">
                <Icon name="sun" />
              </span>
              <span className="moon" aria-hidden="true">
                <Icon name="moon" />
              </span>
            </button>
            <SnowToggle />
          </div>
          <Button href="/#contact" className="nav-cta">
            Let&apos;s talk
          </Button>
          <button
            type="button"
            className="burger"
            onClick={toggleMenu}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="nav-sheet"
          >
            <i />
            <i />
          </button>
        </div>
      </div>

      <nav id="nav-sheet" className="sheet" aria-label="Mobile">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={closeMenu}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
