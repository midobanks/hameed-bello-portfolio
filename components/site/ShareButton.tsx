"use client";

import { Icon } from "./Icon";

type Props = {
  title: string;
  text?: string;
  image?: string;
  label?: string;
};

export function ShareButton({
  title,
  text,
  image,
  label = "Share this case study",
}: Props) {
  function share() {
    window.dispatchEvent(
      new CustomEvent("hb:share", {
        detail: {
          title,
          text,
          image,
          url: window.location.href,
        },
      }),
    );
  }

  return (
    <button
      type="button"
      className="btn ghost"
      aria-haspopup="dialog"
      onClick={share}
    >
      <span className="btn-t">{label}</span>
      <span className="arr-w" aria-hidden="true">
        <Icon name="arrow-up-right" className="arr" />
        <Icon name="arrow-up-right" className="arr arr-b" />
      </span>
    </button>
  );
}
