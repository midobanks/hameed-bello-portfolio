"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import type { CaseStudy } from "@/lib/types";
import { coverArt } from "@/lib/media";
import { Button } from "./Button";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

const AUTOPLAY = 6500;
const SWIPE_THRESHOLD = 44;

type DragState = {
  id: number;
  x: number;
  y: number;
  fired: boolean;
};

function slideStyle(i: number, active: number, n: number): CSSProperties {
  if (i === active) {
    return { "--w": "816px", "--h": "547px", "--t": "0px", "--x": "0px" } as CSSProperties;
  }
  const diff = (i - active + n) % n;
  if (diff === 1) {
    return { "--w": "420px", "--h": "320px", "--t": "110px", "--x": "calc(50vw - 210px)" } as CSSProperties;
  }
  if (diff === n - 1) {
    return { "--w": "420px", "--h": "320px", "--t": "110px", "--x": "calc(210px - 50vw)" } as CSSProperties;
  }
  return { "--w": "420px", "--h": "320px", "--t": "110px", "--x": "0px" } as CSSProperties;
}

function slideClass(i: number, active: number, n: number) {
  if (i === active) return "on";
  const diff = (i - active + n) % n;
  if (diff === 1 || diff === n - 1) return "side";
  return "off";
}

export function WorkCarousel({ studies }: { studies: CaseStudy[] }) {
  const items = studies.filter((s) => s.cover);
  const n = items.length;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<DragState | null>(null);
  const suppressClick = useRef(false);
  const cleanupRef = useRef<(() => void) | null>(null);
  const suppressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = useCallback(
    (dir: number) => {
      if (n < 1) return;
      setActive((a) => (a + dir + n) % n);
    },
    [n],
  );

  useEffect(() => {
    if (paused || dragging || n < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % n), AUTOPLAY);
    return () => clearTimeout(t);
  }, [active, paused, dragging, n]);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
      if (suppressTimer.current) clearTimeout(suppressTimer.current);
    };
  }, []);

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest(".acts") || target.closest("button")) return;

    dragRef.current = { id: e.pointerId, x: e.clientX, y: e.clientY, fired: false };
    setDragging(true);

    const onMove = (ev: PointerEvent) => {
      const d = dragRef.current;
      if (!d || d.id !== ev.pointerId) return;
      const dx = ev.clientX - d.x;
      const dy = ev.clientY - d.y;
      if (!d.fired && Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) {
        d.fired = true;
        suppressClick.current = true;
        if (suppressTimer.current) clearTimeout(suppressTimer.current);
        suppressTimer.current = setTimeout(() => {
          suppressClick.current = false;
        }, 80);
        go(dx < 0 ? 1 : -1);
      }
    };

    const onUp = (ev: PointerEvent) => {
      if (!dragRef.current || dragRef.current.id !== ev.pointerId) return;
      dragRef.current = null;
      setDragging(false);
      cleanup();
    };

    const cleanup = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      cleanupRef.current = null;
    };

    cleanupRef.current?.();
    cleanupRef.current = cleanup;
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  }

  function onHitClick(e: ReactMouseEvent<HTMLAnchorElement>, i: number) {
    if (suppressClick.current) {
      e.preventDefault();
      suppressClick.current = false;
      return;
    }
    if (i !== active) {
      e.preventDefault();
      setActive(i);
    }
  }

  function share(study: CaseStudy) {
    const url =
      study.hasDetail || !study.href
        ? `${window.location.origin}/work/${study.slug}`
        : study.href;
    window.dispatchEvent(
      new CustomEvent("hb:share", {
        detail: {
          title: study.title,
          text: study.tagline,
          url,
          image: study.cover,
        },
      }),
    );
  }

  if (n === 0) return null;

  return (
    <section id="work" className="work">
      <div className="wrap">
        <div className="sec-head center-y">
          <Reveal className="eyebrow-block">
            <span className="eyebrow">
              <span className="dot" style={{ "--d": "#00ABFA" } as CSSProperties} />
              Selected work
            </span>
            <h2 className="h32">
              Recent products <span className="fade">&amp; case studies.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="head-r">
            <p className="body16">
              PRDs, teardowns, UX audits and 0→1 builds — each one measured by
              the outcome it created, not the output it produced.
            </p>
            <Button href="/work" variant="ghost" small>
              All work
            </Button>
          </Reveal>
        </div>

        <div
          className={`carousel ${dragging ? "dragging" : ""}`}
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected work"
          tabIndex={0}
          onPointerDown={onPointerDown}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") {
              e.preventDefault();
              go(1);
            }
            if (e.key === "ArrowLeft") {
              e.preventDefault();
              go(-1);
            }
          }}
        >
          {items.map((study, i) => {
            const cls = slideClass(i, active, n);
            const external = !study.hasDetail && Boolean(study.href);
            const href = study.hasDetail
              ? `/work/${study.slug}`
              : study.href ?? `/work/${study.slug}`;
            const label = study.hasDetail ? `Read the ${study.title} case study` : `View ${study.title}`;
            const hitProps = {
              className: "slide-hit",
              "aria-label": i === active ? label : `Show ${study.title}`,
              tabIndex: i === active ? 0 : -1,
              draggable: false,
              onClick: (e: ReactMouseEvent<HTMLAnchorElement>) => onHitClick(e, i),
            };

            return (
              <article
                key={study.slug}
                className={`slide ${cls}`}
                style={slideStyle(i, active, n)}
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}: ${study.title}`}
              >
                {study.cover ? (
                  <Image
                    src={coverArt(study.cover) ?? study.cover}
                    alt={`${study.title} cover`}
                    fill
                    sizes="(max-width: 900px) 100vw, 816px"
                    className="slide-img"
                    priority={i === 0}
                    draggable={false}
                  />
                ) : null}
                {external && href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer" {...hitProps} />
                ) : (
                  <Link href={href} {...hitProps} />
                )}
                <span className="shade" aria-hidden="true" />
                <div className="meta">
                  <div className="meta-txt">
                    <h3>{study.title}</h3>
                    <p>{study.tagline}</p>
                  </div>
                  <div className="acts">
                    <span className="meta-chip">
                      <Icon name="layers" />
                      {study.impact}
                    </span>
                    <button
                      type="button"
                      className="share-btn"
                      aria-label={`Share ${study.title}`}
                      onClick={() => share(study)}
                    >
                      <Icon name="arrow-up-right" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          {items[active]?.title}
        </p>

        <div className="car-ctrl">
          <div className={`dots ${paused || dragging ? "paused" : ""}`}>
            {items.map((study, i) => (
              <button
                key={study.slug}
                type="button"
                className={i === active ? "on" : undefined}
                aria-label={`Show ${study.title}`}
                aria-current={i === active ? "true" : undefined}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
          <div className="arrows">
            <button
              type="button"
              className="circ"
              aria-label="Previous project"
              onClick={() => go(-1)}
            >
              <Icon name="arrow-left" />
            </button>
            <button
              type="button"
              className="circ"
              aria-label="Next project"
              onClick={() => go(1)}
            >
              <Icon name="arrow-right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
