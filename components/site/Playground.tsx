"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import {
  playgroundCategories,
  playgroundItems,
  type PlaygroundItem,
} from "@/lib/site";
import { Lightbox } from "./Lightbox";
import { Reveal } from "./Reveal";

type Cat = "all" | PlaygroundItem["cat"];

const BENTO_WIDTHS = [2, 1, 1, 1, 1, 2];

export function Playground({
  items = playgroundItems,
  categories = playgroundCategories,
}: {
  items?: PlaygroundItem[];
  categories?: typeof playgroundCategories;
}) {
  const [cat, setCat] = useState<Cat>("all");
  const [dock, setDock] = useState(false);
  const [lbIndex, setLbIndex] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const isFiltered = cat !== "all";
  const list = isFiltered ? items.filter((it) => it.cat === cat) : items;

  const closeLb = useCallback(() => setLbIndex(null), []);
  const setLb = useCallback((i: number) => setLbIndex(i), []);

  useEffect(() => {
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      setDock(r.top < vh * 0.55 && r.bottom > vh * 0.3);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const updatePill = () => {
      const btn = btnRefs.current[cat];
      const pill = pillRef.current;
      if (!btn || !pill) return;
      pill.style.width = `${btn.offsetWidth}px`;
      pill.style.transform = `translateX(${btn.offsetLeft}px)`;
    };
    updatePill();
    const t = setTimeout(updatePill, 150);
    window.addEventListener("resize", updatePill);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", updatePill);
    };
  }, [cat, items]);

  return (
    <section id="playground" className="playground" ref={sectionRef}>
      <div className="wrap">
        <div className="sec-head">
          <Reveal className="eyebrow-block">
            <span className="eyebrow">
              <span className="dot" style={{ "--d": "#98DB13" } as CSSProperties} />
              Playground
            </span>
            <h2 className="h32">
              Design explorations <span className="fade">&amp; side quests.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="head-r">
            <p className="body16">
              A working shelf of product UI, PRDs, teardowns and internal
              tools. Filter by type, or tap any tile to look closer.
            </p>
          </Reveal>
        </div>

        <div className={`pg-grid ${isFiltered ? "filtered" : ""}`}>
          {list.map((item, i) => {
            const style = isFiltered
              ? ({ "--k": i } as CSSProperties)
              : ({
                  "--gaps": 3,
                  "--fw": BENTO_WIDTHS[i % BENTO_WIDTHS.length],
                  "--k": i,
                } as CSSProperties);

            return (
              <button
                key={item.id}
                type="button"
                className="pc"
                style={style}
                aria-label={`Open ${item.title}`}
                onClick={() => setLbIndex(i)}
              >
                <span className="pc-label">
                  {categories.find((c) => c.id === item.cat)?.label ?? item.kind}{" "}
                  · {item.year}
                </span>
                <span className="pc-img">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1120px) 50vw, 33vw"
                  />
                </span>
                <span className="pc-foot">
                  <span className="who">
                    <b>{item.title}</b>
                    <i>{item.kind}</i>
                  </span>
                  <span className="pc-yr">{item.year}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className={`filter-dock ${dock ? "show" : ""}`}>
        <div className="filter" role="tablist" aria-label="Filter playground work">
          <span ref={pillRef} className="f-pill" aria-hidden="true" />
          {categories.map((c) => (
            <button
              key={c.id}
              ref={(el) => {
                btnRefs.current[c.id] = el;
              }}
              type="button"
              role="tab"
              aria-selected={cat === c.id}
              className={`f-btn ${cat === c.id ? "on" : ""}`}
              onClick={() => {
                setCat(c.id);
                setLbIndex(null);
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <Lightbox items={list} index={lbIndex} onClose={closeLb} onIndex={setLb} />
    </section>
  );
}
