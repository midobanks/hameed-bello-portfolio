import type { CSSProperties } from "react";
import { evidenceSources } from "@/lib/site";
import type { Metric } from "@/lib/types";
import { Button } from "./Button";
import { Reveal } from "./Reveal";

const COLORS = ["#00ABFA", "#98DB13", "#FA00DD", "#FA0000"];

function tagFor(label: string) {
  const l = label.toLowerCase();
  if (l.includes("picnic")) return "Picnic";
  if (l.includes("amazon")) return "Amazon";
  if (l.includes("dorewa")) return "Dorewa";
  if (l.includes("crust")) return "Crust Africa";
  return "Outcome";
}

export function EvidenceBoard({ metrics }: { metrics: Metric[] }) {
  return (
    <section id="evidence" className="testi-sec">
      <div className="wrap">
        <div className="sec-head center-y">
          <Reveal className="eyebrow-block">
            <span className="eyebrow">
              <span className="dot" style={{ "--d": "#98DB13" } as CSSProperties} />
              Evidence, not opinions
            </span>
            <h2 className="h32">
              What the work <span className="fade">actually changed.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="head-r">
            <p className="body16">
              No borrowed testimonials, no vanity numbers — just outcomes from
              real products, shop floors and teams I&apos;ve worked with.
            </p>
          </Reveal>
        </div>

        <Reveal>
          <div className="ev-board">
            {metrics.map((m, i) => {
              const color = COLORS[i % COLORS.length];
              return (
                <article
                  key={m.label}
                  className="ev-card"
                  style={{ "--d": color } as CSSProperties}
                >
                  <span className="ev-tag">
                    <span
                      className="dot"
                      style={{ "--d": color } as CSSProperties}
                      aria-hidden="true"
                    />
                    {tagFor(m.label)}
                  </span>
                  <strong className="ev-val">{m.value}</strong>
                  <span className="ev-label">{m.label}</span>
                </article>
              );
            })}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="ev-sources">
            <span className="ev-k">Grounded in roles at</span>
            <div className="ev-list">
              {evidenceSources.map((s) => (
                <div key={s.tag} className="ev-src">
                  <span
                    className="ev-av"
                    style={{ background: s.color }}
                    aria-hidden="true"
                  >
                    {s.initials}
                  </span>
                  <span>
                    <b>{s.tag}</b>
                    <small>{s.when}</small>
                  </span>
                </div>
              ))}
            </div>
            <Button href="/work" variant="ghost" small>
              Read the case studies
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
