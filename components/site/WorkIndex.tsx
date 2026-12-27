import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/lib/types";
import { coverArt } from "@/lib/media";
import { Icon } from "./Icon";

export function WorkIndex({ studies }: { studies: CaseStudy[] }) {
  return (
    <div className="wgrid">
      {studies.map((study) => {
        const isDetail = study.hasDetail;
        const external = !isDetail && Boolean(study.href);
        const href = isDetail ? `/work/${study.slug}` : study.href ?? "/work";
        const label = isDetail
          ? "Read case study"
          : study.hrefLabel ?? "View work";

        const inner = (
          <>
            <div className="wcard-img">
              {study.cover ? (
                <Image
                  src={coverArt(study.cover) ?? study.cover}
                  alt={`${study.title} cover`}
                  fill
                  sizes="(max-width: 767px) 100vw, 540px"
                />
              ) : null}
            </div>
            <div className="wcard-body">
              <div className="wcard-top">
                <span>{study.industry}</span>
                <b>{study.year}</b>
              </div>
              <h2>{study.title}</h2>
              <p>{study.tagline}</p>
              <div className="wcard-foot">
                <span className="wcard-tag">{study.type}</span>
                <span className="wcard-go">
                  {label}
                  <span className="circ" aria-hidden="true">
                    <Icon name={isDetail ? "arrow-right" : "arrow-up-right"} />
                  </span>
                </span>
              </div>
            </div>
          </>
        );

        if (!isDetail && !external) {
          return (
            <div key={study.slug} className="wcard">
              {inner}
            </div>
          );
        }

        if (external) {
          return (
            <a
              key={study.slug}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="wcard"
              aria-label={`${label}: ${study.title}`}
            >
              {inner}
            </a>
          );
        }

        return (
          <Link
            key={study.slug}
            href={href}
            className="wcard"
            aria-label={`${label}: ${study.title}`}
          >
            {inner}
          </Link>
        );
      })}
    </div>
  );
}
