"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { Icon } from "./Icon";

const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const SNOW_KEY = "hb-snow";
const SNOW_EVENT = "hb:snow-updated";

function subscribeReduced(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia(REDUCED_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReduced() {
  return (
    typeof window !== "undefined" && window.matchMedia(REDUCED_QUERY).matches
  );
}

function subscribeSnow(cb: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(SNOW_EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(SNOW_EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function getSnow() {
  try {
    return typeof window !== "undefined" && localStorage.getItem(SNOW_KEY) === "on";
  } catch {
    return false;
  }
}

type FlakeKind = "speck" | "crystal" | "soft" | "bokeh";

type Flake = {
  kind: FlakeKind;
  x: number;
  y: number;
  z: number;
  r: number;
  vy: number;
  sway: number;
  phase: number;
  rot: number;
  vr: number;
};

const TAU = Math.PI * 2;
const SHADOW = "rgba(1, 26, 38, 0.16)";

function spawn(kind: FlakeKind, w: number, h: number): Flake {
  const base = {
    x: Math.random() * (w + 120) - 60,
    y: Math.random() * (h + 40) - 20,
    z: 0.45 + Math.random() * 0.55,
    vy: 0.35 + Math.random() * 0.45,
    sway: 0.012 + Math.random() * 0.02,
    phase: Math.random() * TAU,
    rot: Math.random() * TAU,
    vr: (Math.random() - 0.5) * 0.02,
  };
  switch (kind) {
    case "crystal":
      return { ...base, kind, r: 3.5 + Math.random() * 4.5 };
    case "soft":
      return { ...base, kind, r: 2.5 + Math.random() * 3, vy: base.vy * 0.7 };
    case "bokeh":
      return { ...base, kind, r: 9 + Math.random() * 12, vy: base.vy * 0.5 };
    default:
      return { ...base, kind, r: 0.7 + Math.random() * 1.3 };
  }
}

function makeFlakes(w: number, h: number): Flake[] {
  const small = w < 760;
  const counts: Array<[FlakeKind, number]> = small
    ? [
        ["speck", 16],
        ["crystal", 3],
        ["soft", 1],
        ["bokeh", 2],
      ]
    : [
        ["speck", 26],
        ["crystal", 5],
        ["soft", 2],
        ["bokeh", 3],
      ];
  return counts
    .flatMap(([kind, n]) => Array.from({ length: n }, () => spawn(kind, w, h)))
    .sort((a, b) => a.z - b.z);
}

function drawFlake(ctx: CanvasRenderingContext2D, f: Flake) {
  const depth = 0.4 + f.z * 0.6;
  ctx.save();
  ctx.translate(f.x, f.y);
  if (f.kind === "speck") {
    ctx.fillStyle = SHADOW;
    ctx.beginPath();
    ctx.arc(0, 1, f.r, 0, TAU);
    ctx.fill();
    ctx.fillStyle = `rgba(255,255,255,${(depth * 0.9).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(0, 0, f.r, 0, TAU);
    ctx.fill();
  } else if (f.kind === "soft") {
    ctx.fillStyle = SHADOW;
    ctx.beginPath();
    ctx.arc(0, 2, f.r * 1.5, 0, TAU);
    ctx.fill();
    ctx.fillStyle = `rgba(255,255,255,${(depth * 0.55).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(0, 0, f.r * 1.5, 0, TAU);
    ctx.fill();
  } else if (f.kind === "bokeh") {
    ctx.strokeStyle = `rgba(190,215,240,${(depth * 0.5).toFixed(3)})`;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(0, 0, f.r, 0, TAU);
    ctx.stroke();
    ctx.fillStyle = `rgba(255,255,255,${(depth * 0.2).toFixed(3)})`;
    ctx.beginPath();
    ctx.arc(0, 0, f.r * 0.5, 0, TAU);
    ctx.fill();
  } else {
    ctx.rotate(f.rot);
    ctx.lineCap = "round";
    const arms = (r: number) => {
      for (let i = 0; i < 3; i++) {
        const ang = (i * Math.PI) / 3;
        const dx = Math.cos(ang);
        const dy = Math.sin(ang);
        ctx.beginPath();
        ctx.moveTo(-dx * r, -dy * r);
        ctx.lineTo(dx * r, dy * r);
        ctx.stroke();
      }
      for (let i = 0; i < 6; i++) {
        const ang = (i * Math.PI) / 3;
        const x1 = Math.cos(ang) * r;
        const y1 = Math.sin(ang) * r;
        const t1 = ang + Math.PI / 6;
        const t2 = ang - Math.PI / 6;
        const l = r * 0.4;
        ctx.beginPath();
        ctx.moveTo(x1 - Math.cos(t1) * l, y1 - Math.sin(t1) * l);
        ctx.lineTo(x1 + Math.cos(t1) * l, y1 + Math.sin(t1) * l);
        ctx.moveTo(x1 - Math.cos(t2) * l, y1 - Math.sin(t2) * l);
        ctx.lineTo(x1 + Math.cos(t2) * l, y1 + Math.sin(t2) * l);
        ctx.stroke();
      }
    };
    ctx.strokeStyle = SHADOW;
    ctx.lineWidth = 1.7;
    arms(f.r);
    ctx.strokeStyle = `rgba(255,255,255,${depth.toFixed(3)})`;
    ctx.lineWidth = 1;
    arms(f.r);
  }
  ctx.restore();
}

export function SnowToggle() {
  const on = useSyncExternalStore(subscribeSnow, getSnow, () => false);
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, () => false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const flakes = useRef<Flake[]>([]);

  useEffect(() => {
    document.documentElement.setAttribute("data-snow", on ? "on" : "");
  }, [on]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!on || reduced || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes.current = makeFlakes(w, h);
    };
    resize();
    window.addEventListener("resize", resize);

    let raf = 0;
    let last = performance.now();
    let t = Math.random() * 1000;

    const step = (now: number) => {
      raf = requestAnimationFrame(step);
      const dt = Math.min((now - last) / 16.7, 3);
      last = now;
      if (document.hidden) return;
      t += dt;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);
      const wind = Math.sin(t * 0.03) * 0.45;
      for (const f of flakes.current) {
        f.y += f.vy * dt * (0.6 + f.z * 0.8);
        f.x += (Math.sin(t * f.sway * 10 + f.phase) * (0.5 + f.z) * 0.9 + wind) * dt;
        f.rot += f.vr * dt;
        if (f.y - f.r * 3 > h) {
          f.y = -f.r * 3;
          f.x = Math.random() * (w + 120) - 60;
        }
        if (f.x > w + 80) f.x = -60;
        else if (f.x < -80) f.x = w + 60;
        drawFlake(ctx, f);
      }
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [on, reduced]);

  function toggle() {
    const next = !on;
    try {
      if (next) localStorage.setItem(SNOW_KEY, "on");
      else localStorage.removeItem(SNOW_KEY);
    } catch {
      /* storage unavailable */
    }
    window.dispatchEvent(new Event(SNOW_EVENT));
  }

  return (
    <>
      <button
        type="button"
        className={`snow-toggle ${on ? "on" : ""}`}
        onClick={toggle}
        aria-pressed={on}
        disabled={reduced}
        title={
          reduced
            ? "Snow is paused — your system prefers reduced motion"
            : on
              ? "Snow: on"
              : "Snow: off"
        }
        aria-label={
          reduced
            ? "Snow toggle (disabled for reduced motion)"
            : on
              ? "Turn snow off"
              : "Turn snow on"
        }
      >
        <Icon name="snow" />
      </button>
      <canvas
        ref={canvasRef}
        className={`xsnow ${on ? "on" : ""}`}
        aria-hidden="true"
      />
    </>
  );
}
