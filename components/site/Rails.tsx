"use client";

import { useEffect, useRef, useState } from "react";

const SECTIONS: [string, string, boolean][] = [
  // selector, label, onlyOnHome
  ["#work", "Work", true],
  ["#about", "Why me", true],
  ["#services", "Services", true],
  ["#process", "Process", true],
  [".tools-sec", "Tools", true],
  ["#built", "Built", true],
  ["#evidence", "Evidence", true],
  ["#faq", "FAQ", true],
  ["#contact", "Contact", true],
];

export function Rails() {
  const [label, setLabel] = useState("");
  const [pct, setPct] = useState(0);
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const compute = () => {
      raf.current = null;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      setPct(Math.round(progress * 100));

      let current = "";
      const isHome = window.location.pathname === "/";
      if (isHome) {
        for (const [sel, name] of SECTIONS) {
          const el = document.querySelector(sel);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) current = name;
        }
      }
      setLabel(current);
    };

    const onScroll = () => {
      if (raf.current === null) raf.current = requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf.current !== null) cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div className="rail rail-l" aria-hidden="true">
        <div className="ruler" />
        <div className="rail-pos">
          <i style={{ opacity: label ? 1 : 0 }}>{label || "Home"}</i>
        </div>
      </div>
      <div className="rail rail-r" aria-hidden="true">
        <div className="ruler" />
        <div className="rail-pos">
          <i>{pct}%</i>
        </div>
      </div>
    </>
  );
}
