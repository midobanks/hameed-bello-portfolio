import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "ghost" | "neutral" | "onDark";

const styles: Record<Variant, string> = {
  primary: "bg-ink text-snow shadow-subtle hover:bg-graphite rounded-[14px]",
  ghost:
    "bg-snow text-iron border border-iron/60 hover:border-iron hover:text-ink rounded-[10000px]",
  neutral: "bg-paper text-graphite border border-cloud hover:border-iron rounded-[14px]",
  onDark:
    "bg-snow text-ink shadow-subtle hover:bg-mist rounded-[14px]",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  external?: boolean;
  className?: string;
};

export function PillButton({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: Props) {
  const classes = `inline-flex items-center justify-center gap-2 px-4 py-3 text-[14px] transition-colors ${styles[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
