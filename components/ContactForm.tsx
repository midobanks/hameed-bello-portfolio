"use client";

import { useState } from "react";

export function ContactForm({ email }: { email: string }) {
  const [name, setName] = useState("");
  const [emailFrom, setEmailFrom] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );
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
      <div className="rounded-[36px] bg-slate p-8">
        <span className="inline-flex rounded-[12px] bg-ember px-2 py-0.5 text-[12px] font-medium text-snow">
          Sent
        </span>
        <p className="text-heading-sm mt-4 text-snow">Message sent.</p>
        <p className="mt-3 max-w-md text-[15px] leading-[1.6] text-white/70">
          Thanks, {name || "friend"} — I&apos;ll get back to you as soon as I
          can.
        </p>
      </div>
    );
  }

  const inputClasses =
    "mt-2 w-full rounded-[14px] border border-cloud bg-snow px-4 py-3 text-[15px] text-graphite outline-none transition-colors placeholder:text-ash focus:border-iron";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-caption font-medium text-fog">
            Your name
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClasses}
            placeholder="Jane Doe"
          />
        </div>
        <div>
          <label htmlFor="email" className="text-caption font-medium text-fog">
            Your email
          </label>
          <input
            id="email"
            type="email"
            required
            value={emailFrom}
            onChange={(e) => setEmailFrom(e.target.value)}
            className={inputClasses}
            placeholder="jane@company.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-caption font-medium text-fog">
          Message
        </label>
        <textarea
          id="message"
          required
          rows={6}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClasses} resize-y leading-[1.6]`}
          placeholder="Tell me about your product or challenge..."
        />
      </div>

      {status === "error" && error && (
        <p className="rounded-[14px] border border-cloud bg-paper px-4 py-3 text-[14px] text-iron">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center justify-center gap-2 rounded-[14px] bg-ink px-4 py-3 text-[14px] text-snow shadow-subtle transition-colors hover:bg-graphite disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send message"}
      </button>
    </form>
  );
}
