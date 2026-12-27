"use client";

import { useState, type CSSProperties } from "react";
import type { FaqItem } from "@/lib/site";
import { Button } from "./Button";
import { Reveal } from "./Reveal";

export function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="faq-sec">
      <div className="wrap">
        <div className="faq-layout">
          <div className="faq-intro">
            <span className="eyebrow">
              <span className="dot" style={{ "--d": "#FA00DD" } as CSSProperties} />
              FAQ
            </span>
            <h2 className="h32">
              Still curious? <span className="fade">Good.</span>
            </h2>
            <p className="body16">
              The questions I get most from founders, hiring managers and
              product teams — answered plainly.
            </p>
            <Button href="/contact" variant="ghost" small>
              Ask me anything
            </Button>
          </div>

          <Reveal className="faq">
            {items.map((item, i) => {
              const isOpen = open === i;
              const btnId = `faq-btn-${i}`;
              const panelId = `faq-panel-${i}`;
              return (
                <div key={item.q} className={`fq ${isOpen ? "open" : ""}`}>
                  <button
                    id={btnId}
                    type="button"
                    className="fq-q"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{item.q}</span>
                    <i aria-hidden="true" />
                  </button>
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className="fq-a"
                    aria-hidden={!isOpen}
                  >
                    <div>
                      <p>{item.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
