import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

export function SectionHeadline({ children, className = "" }: Props) {
  return <h2 className={`text-heading-lg text-ink ${className}`}>{children}</h2>;
}
