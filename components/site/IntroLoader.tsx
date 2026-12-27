"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";

const SCATTER: [number, number, number][] = [
  [-40, -32, -18],
  [38, -36, 14],
  [-46, 4, 9],
  [44, 2, -12],
  [-30, 34, 20],
  [30, 34, -16],
  [0, -42, 6],
  [-14, -2, -6],
  [16, 0, 10],
];

type Props = { shots: { src: string; alt: string }[] };

export function IntroLoader({ shots }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const root = rootRef.current;
    if (!root || !html.classList.contains("intro-on")) return;

    let raf = 0;
    let finished = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const DURATION = 2100;

    const cleanup = () => {
      if (finished) return;
      finished = true;
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      html.classList.remove("intro-on", "loading");
      try {
        sessionStorage.setItem("hb-intro", "1");
      } catch {
        /* storage unavailable */
      }
    };

    const dismiss = () => {
      if (finished) return;
      root.classList.add("out");
      timers.push(setTimeout(cleanup, 460));
    };

    const onKey = (e: KeyboardEvent) => {
      if (["Escape", "Enter", " "].includes(e.key)) dismiss();
    };

    root.addEventListener("click", dismiss);
    window.addEventListener("keydown", onKey);

    const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / DURATION);
      const eased = 1 - Math.pow(1 - p, 3);
      if (numRef.current) {
        numRef.current.textContent = String(Math.max(1, Math.round(eased * 100)));
      }
      if (p < 1) {
        raf = requestAnimationFrame(tick);
        return;
      }
      if (numRef.current) numRef.current.textContent = "100";
      root.classList.add("named");
      timers.push(
        setTimeout(() => {
          root.classList.add("out");
          timers.push(setTimeout(cleanup, 480));
        }, 1250),
      );
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      root.removeEventListener("click", dismiss);
      window.removeEventListener("keydown", onKey);
      html.classList.remove("intro-on", "loading", "menu-open");
    };
  }, []);

  return (
    <div id="intro" ref={rootRef} className="intro" aria-hidden="true">
      <div className="intro-tiles">
        {shots.slice(0, 9).map((shot, i) => (
          <div
            key={shot.src}
            className="it"
            style={
              {
                "--i": i,
                "--x": SCATTER[i][0],
                "--y": SCATTER[i][1],
                "--r": SCATTER[i][2],
              } as CSSProperties
            }
          >
            <Image src={shot.src} alt="" fill sizes="120px" priority={i < 3} />
          </div>
        ))}
      </div>
      <div className="intro-count">
        <b>
          <span ref={numRef}>1</span>
          <small>%</small>
        </b>
      </div>
      <p className="intro-skip">Tap anywhere to skip</p>
      <div className="intro-name">
        <b>
          I turn complex problems
          <br />
          into working products.
        </b>
        <span className="sub">Product manager &amp; designer</span>
      </div>
    </div>
  );
}
