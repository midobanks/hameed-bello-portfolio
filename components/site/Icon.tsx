import type { SVGProps } from "react";

export type IconName =
  | "arrow-right"
  | "arrow-left"
  | "arrow-up-right"
  | "plus"
  | "sun"
  | "moon"
  | "mail"
  | "linkedin"
  | "medium"
  | "phone"
  | "copy"
  | "check"
  | "close"
  | "grid"
  | "layers"
  | "doc"
  | "tool"
  | "eye"
  | "snow";

const paths: Record<IconName, React.ReactNode> = {
  "arrow-right": <path d="M4.5 12h15M13 5.5l6.5 6.5L13 18.5" />,
  "arrow-left": <path d="M19.5 12h-15M11 5.5 4.5 12 11 18.5" />,
  "arrow-up-right": <path d="M6.5 17.5 17.5 6.5M8.5 6.5h9v9" />,
  plus: <path d="M12 4.5v15M4.5 12h15" />,
  sun: (
    <>
      <circle cx="12" cy="12" r="4.1" />
      <path d="M12 2.4v2.3M12 19.3v2.3M2.4 12h2.3M19.3 12h2.3M5.2 5.2l1.6 1.6M17.2 17.2l1.6 1.6M18.8 5.2l-1.6 1.6M6.8 17.2l-1.6 1.6" />
    </>
  ),
  moon: <path d="M20.6 14.4A8.7 8.7 0 1 1 9.6 3.4a6.9 6.9 0 0 0 11 11Z" />,
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="3" />
      <path d="m4 7.5 8 5.7 8-5.7" />
    </>
  ),
  linkedin: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M8 10.5V17M8 7.4v.2M12 17v-3.6a2.4 2.4 0 0 1 4.8 0V17M12 10.5V17" />
    </>
  ),
  medium: (
    <>
      <circle cx="6.8" cy="12" r="3.6" />
      <ellipse cx="14.2" cy="12" rx="2.4" ry="3.4" />
      <ellipse cx="19.3" cy="12" rx="1" ry="3" />
    </>
  ),
  phone: (
    <path d="M5.2 4.5h3.1l1.5 4-2 1.4a11.4 11.4 0 0 0 5.3 5.3l1.4-2 4 1.5v3.1a1.7 1.7 0 0 1-1.9 1.7C9.5 19 5 14.5 3.5 6.4a1.7 1.7 0 0 1 1.7-1.9Z" />
  ),
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2.5" />
      <path d="M15.5 8.5V6.8a2.3 2.3 0 0 0-2.3-2.3H6.8a2.3 2.3 0 0 0-2.3 2.3v6.4a2.3 2.3 0 0 0 2.3 2.3h1.7" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  grid: (
    <>
      <rect x="3.5" y="3.5" width="7" height="7" rx="1.8" />
      <rect x="13.5" y="3.5" width="7" height="7" rx="1.8" />
      <rect x="3.5" y="13.5" width="7" height="7" rx="1.8" />
      <rect x="13.5" y="13.5" width="7" height="7" rx="1.8" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3.5 8.5 4.6L12 12.7 3.5 8.1 12 3.5Z" />
      <path d="m4 12.3 8 4.3 8-4.3M4 16.2l8 4.3 8-4.3" />
    </>
  ),
  doc: (
    <>
      <path d="M6 3.5h7l5 5V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 5 20V5a1.5 1.5 0 0 1 1-1.5Z" />
      <path d="M13 3.5v5h5M8.5 12.5h7M8.5 16h5" />
    </>
  ),
  tool: (
    <>
      <path d="M14.5 6.5a4 4 0 0 0 4.9 4.9l-7.4 7.4a2.2 2.2 0 0 1-3.1 0l-1.2-1.2a2.2 2.2 0 0 1 0-3.1l7.4-7.4" />
      <path d="M9.6 8.1 6 4.5 4.5 6l3.6 3.6" />
    </>
  ),
  eye: (
    <>
      <path d="M2.8 12S6.2 5.8 12 5.8 21.2 12 21.2 12 17.8 18.2 12 18.2 2.8 12 2.8 12Z" />
      <circle cx="12" cy="12" r="2.9" />
    </>
  ),
  snow: (
    <>
      <path d="M12 2.8v18.4M4.1 7.4l15.8 9.2M19.9 7.4 4.1 16.6" />
      <path d="m9.7 4 2.3 2.1 2.3-2.1M9.7 20l2.3-2.1 2.3 2.1M4.4 10.2l3-1-.7-3.1M19.6 13.8l-3 1 .7 3.1M4.4 13.8l3 .9-.7 3.2M19.6 10.2l-3-.9.7-3.2" />
    </>
  ),
};

type Props = SVGProps<SVGSVGElement> & { name: IconName };

export function Icon({ name, ...rest }: Props) {
  const filled = name === "phone";
  return (
    <svg
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke={filled ? "none" : "currentColor"}
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {paths[name]}
    </svg>
  );
}
