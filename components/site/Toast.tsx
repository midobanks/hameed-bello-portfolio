"use client";

import { useEffect, useRef, useState } from "react";

export function Toast() {
  const [message, setMessage] = useState("");
  const [show, setShow] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onToast = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (!detail) return;
      setMessage(detail);
      setShow(true);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setShow(false), 2400);
    };
    window.addEventListener("hb:toast", onToast);
    return () => {
      window.removeEventListener("hb:toast", onToast);
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  return (
    <div className={`toast ${show ? "show" : ""}`} role="status" aria-live="polite">
      {message}
    </div>
  );
}
