import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/types";
import { ArrowIcon } from "./ArrowIcon";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  const content = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden">
        {study.cover && (
          <Image
            src={study.cover}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-[12px] border border-cloud bg-snow px-2 py-0.5 text-[13px] text-graphite">
              {study.industry}
            </span>
            {study.accent && (
              <span className="rounded-[12px] bg-ember px-2 py-0.5 text-[12px] font-medium text-snow">
                Featured
              </span>
            )}
          </div>
          <span className="text-[13px] text-fog">{study.index}</span>
        </div>
        <h3 className="text-subheading mt-4 text-ink">{study.title}</h3>
        <p className="mt-2 text-[15px] leading-[1.5] text-fog">
          {study.tagline}
        </p>
        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="rounded-[12px] bg-paper px-2 py-0.5 text-[13px] text-iron">
            {study.impact}
          </span>
          <ArrowIcon className="h-4 w-4 text-ink transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
      </div>
    </>
  );

  const base =
    "group flex h-full flex-col overflow-hidden rounded-[36px] border border-cloud bg-snow transition-colors hover:border-iron";

  if (study.hasDetail) {
    return (
      <Link href={`/work/${study.slug}`} className={base}>
        {content}
      </Link>
    );
  }

  return (
    <a
      href={study.href}
      target="_blank"
      rel="noopener noreferrer"
      className={base}
    >
      {content}
    </a>
  );
}
