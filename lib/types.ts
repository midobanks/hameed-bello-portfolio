export type DetailSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  metric?: { value: string; label: string };
};

export type CaseStudy = {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  industry: string;
  type: string;
  company: string;
  role: string;
  tools: string[];
  year: string;
  duration: string;
  impact: string;
  summary: string;
  featured: boolean;
  accent?: boolean;
  hasDetail: boolean;
  href?: string;
  hrefLabel?: string;
  cover?: string;
  sections?: DetailSection[];
};

export type Service = {
  index: string;
  title: string;
  description: string;
  points: string[];
};

export type TimelineEntry = {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
};

export type Project = {
  title: string;
  tagline: string;
  href?: string;
  hrefLabel?: string;
};

export type Metric = {
  value: string;
  label: string;
};

export type Education = {
  degree: string;
  school: string;
  year?: string;
};

export type Profile = {
  name: string;
  tagline: string;
  role: string;
  location: string;
  email: string;
  phone: string;
  calendly: string;
  cvUrl: string;
  linkedin: string;
  medium: string;
  bio: string[];
};
