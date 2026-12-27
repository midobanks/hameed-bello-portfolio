import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  className?: string;
  arrow?: "right" | "up-right";
  small?: boolean;
  ariaLabel?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  external,
  className = "",
  arrow = "right",
  small,
  ariaLabel,
}: Props) {
  const isExternal =
    external ?? (/^https?:\/\//.test(href) || href.startsWith("mailto:") || href.startsWith("tel:"));

  const classes = [
    "btn",
    variant,
    small ? "sm" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const inner = (
    <>
      <span className="btn-t">{children}</span>
      <span className="arr-w" aria-hidden="true">
        <Icon name={arrow === "up-right" ? "arrow-up-right" : "arrow-right"} className="arr" />
        <Icon name={arrow === "up-right" ? "arrow-up-right" : "arrow-right"} className="arr arr-b" />
      </span>
    </>
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        aria-label={ariaLabel}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel}>
      {inner}
    </Link>
  );
}
