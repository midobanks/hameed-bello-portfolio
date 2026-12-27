"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { ProcessStep } from "@/lib/site";
import { Reveal } from "./Reveal";

export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  const procRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const n = steps.length;
  const denom = Math.max(1, n - 1);

  useEffect(() => {
    const el = procRef.current;
    if (!el) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const reducedFrame = requestAnimationFrame(() => setProgress(1));
      return () => cancelAnimationFrame(reducedFrame);
    }

    let raf = 0;
    const compute = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.78;
      const end = vh * 0.42;
      const total = rect.height + (start - end);
      const raw = (start - rect.top) / total;
      const p = Math.min(1, Math.max(0, raw));
      setProgress(Math.round(p * 1000) / 1000);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="process" className="process-sec">
      <div className="wrap">
        <div className="sec-head center-y">
          <Reveal className="eyebrow-block">
            <span className="eyebrow">
              <span className="dot" style={{ "--d": "#00ABFA" } as CSSProperties} />
              Process
            </span>
            <h2 className="h32">
              From messy problem <span className="fade">to shipped product.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="head-r">
            <p className="body16">
              A simple, repeatable way of working — grounded in the frontline,
              backed by research and accelerated with AI.
            </p>
          </Reveal>
        </div>

        <div
          ref={procRef}
          className="proc"
          style={{ "--p": progress } as CSSProperties}
        >
          <div className="proc-line" aria-hidden="true">
            <span className="proc-fill" />
          </div>
          <ol className="proc-steps">
            {steps.map((step, i) => {
              const on = i === 0 || progress >= (i / denom) * 0.94;
              return (
                <li key={step.n} className={on ? "on" : undefined}>
                  <span className="ps-dot" aria-hidden="true" />
                  <span className="ps-n">{step.n}</span>
                  <h3 className="ps-title">{step.title}</h3>
                  <p>{step.body}</p>
                  <div>
                    {step.chips.map((chip) => (
                      <span key={chip} className="ps-chip">
                        {chip}
                      </span>
                    ))}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
