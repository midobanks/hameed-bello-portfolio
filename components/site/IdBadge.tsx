"use client";

import Image from "next/image";
import {
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { badge } from "@/lib/site";
import type { Profile } from "@/lib/types";
import { Icon } from "./Icon";

const CLAMP_X = 150;
const CLAMP_Y_MIN = -60;
const CLAMP_Y_MAX = 150;
const MAX_ROT = 11;

type Props = {
  profile: Pick<Profile, "email" | "linkedin" | "medium">;
};

export function IdBadge({ profile }: Props) {
  const hangRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ id: number; startX: number; startY: number } | null>(null);
  const [dragging, setDragging] = useState(false);

  function apply(dx: number, dy: number) {
    const el = hangRef.current;
    if (!el) return;
    const x = Math.max(-CLAMP_X, Math.min(CLAMP_X, dx));
    const y = Math.max(CLAMP_Y_MIN, Math.min(CLAMP_Y_MAX, dy));
    const rot = Math.max(-MAX_ROT, Math.min(MAX_ROT, x * 0.055));
    el.style.setProperty("--bx", `${x}px`);
    el.style.setProperty("--by", `${y}px`);
    el.style.setProperty("--br", `${rot}deg`);
  }

  function reset() {
    const el = hangRef.current;
    if (!el) return;
    el.style.setProperty("--bx", "0px");
    el.style.setProperty("--by", "0px");
    el.style.setProperty("--br", "0deg");
  }

  function onDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest("a") || target.closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY };
    setDragging(true);
  }

  function onMove(e: ReactPointerEvent<HTMLDivElement>) {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    apply(e.clientX - d.startX, e.clientY - d.startY);
  }

  function onUp(e: ReactPointerEvent<HTMLDivElement>) {
    if (!dragRef.current) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
    setDragging(false);
    reset();
  }

  return (
    <div
      className={`bd-stage ${dragging ? "dragging" : ""}`}
      role="group"
      aria-label="Draggable ID badge for Hameed Bello"
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
    >
      <div className="bd-hang" ref={hangRef}>
        <span className="bd-strap" aria-hidden="true" />
        <span className="bd-clip" aria-hidden="true" />
        <div className="bd-card">
          <span className="bd-slot" aria-hidden="true" />
          <span className="bd-name">{badge.name}</span>
          <span className="bd-role">{badge.role}</span>
          <div className="bd-photo">
            <Image
              src={badge.photo}
              alt="Hameed Bello"
              fill
              sizes="(max-width: 900px) 160px, 193px"
              draggable={false}
            />
          </div>
          <span className="bd-meta">{badge.meta}</span>
          <div className="bd-social">
            <a href={`mailto:${profile.email}`} aria-label="Email Hameed">
              <Icon name="mail" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hameed on LinkedIn"
            >
              <Icon name="linkedin" />
            </a>
            <a
              href={profile.medium}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hameed on Medium"
            >
              <Icon name="medium" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
