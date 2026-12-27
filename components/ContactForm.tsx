"use client";

import { useState, type CSSProperties } from "react";
import { Icon } from "@/components/site/Icon";

export function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState("");
  const [emailFrom, setEmailFrom] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email: emailFrom, message }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        if (data?.error) {
          setError(data.error);
          openMailto();
        } else {
          setError("Something went wrong. Please try again.");
        }
        setStatus("error");
        return;
      }

      setStatus("done");
    } catch {
      setError("Could not reach the server. Your email client will open instead.");
      openMailto();
      setStatus("error");
    }
  }

  function openMailto() {
    const subject = `Portfolio enquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${emailFrom}\n\n${message}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
  }

  if (status === "done") {
    return (
      <div className="form-done">
        <span className="eyebrow">
          <span
            className="dot"
            style={{ "--d": "#22c55e" } as CSSProperties}
            aria-hidden="true"
          />
          Sent
        </span>
        <h3>Message sent.</h3>
        <p>
          Thanks, {name || "friend"} — I&apos;ll get back to you as soon as I
          can.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <div className="form-row">
        <div className="field">
          <label htmlFor="name">Your name</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Doe"
          />
        </div>
        <div className="field">
          <label htmlFor="email">Your email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={emailFrom}
            onChange={(e) => setEmailFrom(e.target.value)}
            placeholder="jane@company.com"
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about your product or challenge..."
        />
      </div>

      {status === "error" && error ? (
        <p className="form-err" role="alert">
          {error}
        </p>
      ) : null}

      <div className="form-actions">
        <button
          type="submit"
          disabled={status === "sending"}
          className="btn"
        >
          <span className="btn-t">
            {status === "sending" ? "Sending..." : "Send message"}
          </span>
          <span className="arr-w" aria-hidden="true">
            <Icon name="arrow-right" className="arr" />
            <Icon name="arrow-right" className="arr arr-b" />
          </span>
        </button>
        <span className="form-note">
          Prefer email?{" "}
          <a className="u" href={`mailto:${email}`}>
            {email}
          </a>
        </span>
      </div>
    </form>
  );
}
