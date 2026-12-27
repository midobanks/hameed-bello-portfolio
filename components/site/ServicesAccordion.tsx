"use client";

import { useState, type CSSProperties } from "react";
import type { Service } from "@/lib/types";
import { Button } from "./Button";
import { Reveal } from "./Reveal";

export function ServiceList({
  services,
  defaultOpen = 0,
}: {
  services: Service[];
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div className="acc">
      {services.map((service, i) => {
        const isOpen = open === i;
        const panelId = `service-panel-${i}`;
        const btnId = `service-btn-${i}`;

        return (
          <div key={service.title} className={`acc-item ${isOpen ? "open" : ""}`}>
            <button
              id={btnId}
              type="button"
              className="acc-btn"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpen(isOpen ? null : i)}
            >
              <span className="acc-num">{service.index}</span>
              <span className="acc-title">{service.title}</span>
              <span className="acc-tog" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              className="acc-body"
              aria-hidden={!isOpen}
            >
              <div className="acc-in">
                <div className="svc-body">
                  <p>{service.description}</p>
                  <div className="tags">
                    {service.points.map((point, j) => (
                      <span
                        key={point}
                        className="tag"
                        style={{ "--i": j } as CSSProperties}
                      >
                        {point}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function ServicesSection({ services }: { services: Service[] }) {
  return (
    <section id="services" className="services wrap">
      <div className="sec-head">
        <Reveal className="eyebrow-block">
          <span className="eyebrow">
            <span className="dot" style={{ "--d": "#FA00DD" } as CSSProperties} />
            Services
          </span>
          <h2 className="h32">
            Strategy, design <span className="fade">&amp; build.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.08} className="head-r">
          <p className="body16">
            Four ways I help teams move from ambiguity to a shipped outcome.
            Open any item to see exactly what&apos;s included.
          </p>
          <Button href="/services" variant="ghost" small>
            All services
          </Button>
        </Reveal>
      </div>
      <ServiceList services={services} />
    </section>
  );
}
