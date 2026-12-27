"use client";

import { useEffect, useRef } from "react";
import type { PlaygroundItem } from "@/lib/site";
import { Icon } from "./Icon";

type Props = {
  items: PlaygroundItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
};

export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null && index >= 0 && index < items.length;
  const item = open ? items[index] : null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % items.length);
      if (e.key === "ArrowLeft") onIndex((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, index, items.length, onClose, onIndex]);

  const prev = () => {
    if (index === null) return;
    onIndex((index - 1 + items.length) % items.length);
  };
  const next = () => {
    if (index === null) return;
    onIndex((index + 1) % items.length);
  };

  return (
    <div
      className="lb"
      hidden={!open}
      role="dialog"
      aria-modal="true"
      aria-label={item ? `${item.title} preview` : "Image preview"}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {item ? (
        <figure className="lb-fig" key={item.id}>
          <div className="lb-imgwrap">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="lb-img" src={item.src} alt={item.alt} />
          </div>
          <figcaption>
            {item.title}
            <small>
              {item.kind} · {item.year}
            </small>
          </figcaption>
        </figure>
      ) : null}

      <button
        ref={closeRef}
        type="button"
        className="lb-x circ"
        aria-label="Close image preview"
        onClick={onClose}
      >
        <Icon name="close" />
      </button>
      <button
        type="button"
        className="lb-nav prev circ"
        aria-label="Previous image"
        onClick={prev}
      >
        <Icon name="arrow-left" />
      </button>
      <button
        type="button"
        className="lb-nav next circ"
        aria-label="Next image"
        onClick={next}
      >
        <Icon name="arrow-right" />
      </button>
      {open ? (
        <span className="lb-count">
          {index + 1} / {items.length}
        </span>
      ) : null}
    </div>
  );
}
