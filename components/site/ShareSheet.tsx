"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";
import { Icon } from "./Icon";

type ShareData = {
  title: string;
  text?: string;
  url: string;
  image?: string;
};

const ORIGIN = "https://hameedbello.com";

const DEFAULT_DATA: ShareData = {
  title: "Hameed Bello — Product Manager & Designer",
  text: "A Product Mind. A Designer's Eye. A Builder's Hands.",
  url: ORIGIN,
  image: "/images/og.png",
};

export function ShareSheet() {
  const [data, setData] = useState<ShareData>(DEFAULT_DATA);
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const frame = useRef<number | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    setCopied(false);
    document.documentElement.classList.remove("menu-open");
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setVisible(false), 380);
  }, []);

  useEffect(() => {
    const onShare = (e: Event) => {
      const detail = (e as CustomEvent<Partial<ShareData>>).detail ?? {};
      const fallbackUrl =
        typeof window !== "undefined" ? window.location.href : ORIGIN;
      setData({
        title: detail.title || DEFAULT_DATA.title,
        text: detail.text,
        url: detail.url || fallbackUrl,
        image: detail.image || DEFAULT_DATA.image,
      });
      setCopied(false);
      if (closeTimer.current) clearTimeout(closeTimer.current);
      setVisible(true);
      document.documentElement.classList.add("menu-open");
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        frame.current = requestAnimationFrame(() => setOpen(true));
      });
    };

    window.addEventListener("hb:share", onShare);
    return () => {
      window.removeEventListener("hb:share", onShare);
      if (closeTimer.current) clearTimeout(closeTimer.current);
      if (copyTimer.current) clearTimeout(copyTimer.current);
      if (frame.current) cancelAnimationFrame(frame.current);
      document.documentElement.classList.remove("menu-open");
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  async function copyLink() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(data.url);
      } else {
        const ta = document.createElement("textarea");
        ta.value = data.url;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
      }
      setCopied(true);
      window.dispatchEvent(
        new CustomEvent("hb:toast", { detail: "Link copied to clipboard" }),
      );
      if (copyTimer.current) clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.dispatchEvent(
        new CustomEvent("hb:toast", {
          detail: "Couldn't copy — select the link instead",
        }),
      );
    }
  }

  const mailto = `mailto:?subject=${encodeURIComponent(data.title)}&body=${encodeURIComponent(
    `${data.text ? `${data.text}\n\n` : ""}${data.url}`,
  )}`;
  const linkedin = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    data.url,
  )}`;

  return (
    <div
      className={`share ${open ? "open" : ""}`}
      hidden={!visible}
      role="dialog"
      aria-modal="true"
      aria-label="Share this page"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="sh-card">
        <div className="sh-top">
          <span className="pc-label">Share</span>
          <button
            type="button"
            className="sh-x"
            aria-label="Close share dialog"
            onClick={close}
          >
            <Icon name="close" />
          </button>
        </div>

        <div className="sh-prev">
          {data.image ? (
            <Image
              src={data.image}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, 460px"
            />
          ) : null}
          <div className="sh-meta">
            <h3>{data.title}</h3>
            <p>{data.text ?? data.url}</p>
          </div>
        </div>

        <div className="sh-opts">
          <button type="button" className="sh-opt" onClick={copyLink}>
            <span className={`sh-ic ${copied ? "" : "copy"}`}>
              <Icon name={copied ? "check" : "copy"} />
            </span>
            {copied ? "Copied" : "Copy link"}
          </button>
          <a className="sh-opt" href={mailto} onClick={close}>
            <span
              className="sh-ic"
              style={{ "--b": "#0c64df" } as CSSProperties}
            >
              <Icon name="mail" />
            </span>
            Email
          </a>
          <a
            className="sh-opt"
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            onClick={close}
          >
            <span
              className="sh-ic"
              style={{ "--b": "#0a66c2" } as CSSProperties}
            >
              <Icon name="linkedin" />
            </span>
            LinkedIn
          </a>
        </div>

        <div className="sh-link">
          <span>{data.url}</span>
          <button type="button" className="btn sm" onClick={copyLink}>
            <span className="btn-t">{copied ? "Copied" : "Copy"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
