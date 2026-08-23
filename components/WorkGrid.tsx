"use client";

import { useState } from "react";
import type { CaseStudy } from "@/lib/types";
import { CaseStudyCard } from "./CaseStudyCard";

const filters = [
  "All",
  "FinTech",
  "AI",
  "Logistics",
  "GovTech",
  "PropTech",
  "Mobility",
];

export function WorkGrid({ studies }: { studies: CaseStudy[] }) {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? studies
      : studies.filter(
          (c) =>
            c.industry.includes(active) ||
            c.tagline.includes(active) ||
            c.summary.includes(active),
        );

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            className={`rounded-[12px] border px-4 py-2 text-[13px] transition-colors ${
              active === f
                ? "border-ink bg-ink text-snow"
                : "border-cloud bg-snow text-iron hover:border-iron hover:text-ink"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((study) => (
          <CaseStudyCard key={study.slug} study={study} />
        ))}
      </div>
    </>
  );
}
