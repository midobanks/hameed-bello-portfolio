import type { CSSProperties, ReactNode } from "react";

type Props = {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "figure" | "li" | "span";
};

export function Reveal({ children, delay = 0, className = "", as = "div" }: Props) {
  const Tag = as;
  const style = { "--rd": `${delay}s` } as CSSProperties;
  return (
    <Tag className={`reveal ${className}`.trim()} data-reveal style={style}>
      {children}
    </Tag>
  );
}
