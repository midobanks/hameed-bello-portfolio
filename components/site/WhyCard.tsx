"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { stickers, whyCopy } from "@/lib/site";
import type { Profile } from "@/lib/types";
import { Button } from "./Button";

type Offset = { x: number; y: number };

const CLAMP_X = 190;
const CLAMP_Y = 140;

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

export function WhyCard({ profile }: { profile: Profile }) {
  const cardRef = useRef<HTMLElement>(null);
  const [dropped, setDropped] = useState(false);
  const [offsets, setOffsets] = useState<Record<number, Offset>>({});
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const dragRef = useRef<{
    i: number;
    startX: number;
    startY: number;
    ox: number;
    oy: number;
  } | null>(null);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const reducedFrame = requestAnimationFrame(() => setDropped(true));
      return () => cancelAnimationFrame(reducedFrame);
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setDropped(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.28 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  function onDown(e: ReactPointerEvent<HTMLButtonElement>, i: number) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const cur = offsets[i] ?? { x: 0, y: 0 };
    dragRef.current = {
      i,
      startX: e.clientX,
      startY: e.clientY,
      ox: cur.x,
      oy: cur.y,
    };
    setDragIdx(i);
  }

  function onMove(e: ReactPointerEvent<HTMLButtonElement>) {
    const d = dragRef.current;
    if (!d) return;
    const x = clamp(d.ox + (e.clientX - d.startX), -CLAMP_X, CLAMP_X);
    const y = clamp(d.oy + (e.clientY - d.startY), -CLAMP_Y, CLAMP_Y);
    setOffsets((prev) => ({ ...prev, [d.i]: { x, y } }));
  }

  function onUp(e: ReactPointerEvent<HTMLButtonElement>) {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
    setDragIdx(null);
  }

  function nudge(e: React.KeyboardEvent<HTMLButtonElement>, i: number) {
    const step = e.shiftKey ? 24 : 8;
    let dx = 0;
    let dy = 0;
    if (e.key === "ArrowLeft") dx = -step;
    else if (e.key === "ArrowRight") dx = step;
    else if (e.key === "ArrowUp") dy = -step;
    else if (e.key === "ArrowDown") dy = step;
    else return;
    e.preventDefault();
    setOffsets((prev) => {
      const cur = prev[i] ?? { x: 0, y: 0 };
      return {
        ...prev,
        [i]: {
          x: clamp(cur.x + dx, -CLAMP_X, CLAMP_X),
          y: clamp(cur.y + dy, -CLAMP_Y, CLAMP_Y),
        },
      };
    });
  }

  return (
    <section id="about" className="why-sec">
      <div className="wrap">
        <div className="why-track">
          <article
            ref={cardRef}
            className={`why card24 ${dropped ? "dropped" : ""}`}
          >
            <div className="why-eye eyebrow">
              <span className="dot" style={{ "--d": "#FA0000" } as CSSProperties} />
              Why me
            </div>

            <div className="why-phone">
              <Image
                src="/images/site/why-phone.webp"
                alt="Phone mockup showing a product interface built by Hameed"
                width={682}
                height={1406}
                sizes="(max-width: 900px) 280px, 341px"
              />
            </div>

            <div className="why-copy">
              <h2 className="h32">
                <b>{whyCopy.strong}</b>
                <span className="fade">{whyCopy.fade}</span>
              </h2>
              <p className="body16">
                Product strategy, UX design and hands-on building in one
                person. I&apos;ve shipped improvements inside high-volume
                operations at Picnic, DHL and Amazon — and built an AI-native
                product 0→1 on my own. Fewer handoffs, clearer decisions and
                faster delivery.
              </p>
              <Button href={profile.cvUrl} variant="ghost" arrow="up-right">
                View my résumé
              </Button>
            </div>

            <div className="stickers">
              {stickers.map((s, i) => {
                const off = offsets[i] ?? { x: 0, y: 0 };
                const isDrag = dragIdx === i;
                return (
                  <button
                    key={s.text}
                    type="button"
                    className={`stk ${s.corner ? "corner" : ""} ${isDrag ? "drag" : ""}`}
                    style={
                      {
                        "--c": s.color,
                        "--r": s.rotate,
                        "--i": i,
                        "--tx": `${off.x}px`,
                        "--ty": `${off.y}px`,
                        left: s.left,
                        top: s.top,
                      } as CSSProperties
                    }
                    aria-label={`Sticker: ${s.text}. Drag or use arrow keys to move.`}
                    onPointerDown={(e) => onDown(e, i)}
                    onPointerMove={onMove}
                    onPointerUp={onUp}
                    onPointerCancel={onUp}
                    onKeyDown={(e) => nudge(e, i)}
                  >
                    {s.text}
                  </button>
                );
              })}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
