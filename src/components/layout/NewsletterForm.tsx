"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/format";

export function NewsletterForm({ compact = false, tone = "light" }: { compact?: boolean; tone?: "light" | "dark" }) {
  const id = useId();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage("Enter a valid email address.");
      return;
    }
    const key = "narvya-newsletter";
    const existing = JSON.parse(localStorage.getItem(key) || "[]") as string[];
    const next = [email, ...existing.filter((item) => item.toLowerCase() !== email.toLowerCase())].slice(0, 20);
    localStorage.setItem(key, JSON.stringify(next));
    setEmail("");
    setMessage("Saved on this device. It is not sent to a mailing service yet.");
  }

  const dark = tone === "dark";

  return (
    <form onSubmit={onSubmit} className={cn(compact ? "" : "mx-auto max-w-xl")}>
      <div className={cn("flex flex-col gap-3 sm:flex-row", compact && "sm:flex-col")}>
        <label className="sr-only" htmlFor={id}>
          Email address
        </label>
        <input
          id={id}
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Email address"
          required
          className={cn(
            "w-full border px-4 py-3 text-sm outline-none",
            dark ? "border-ivory/30 bg-transparent text-ivory placeholder:text-ivory/50" : "border-line bg-white text-ink",
          )}
        />
        <button
          type="submit"
          className={cn(
            "px-6 py-3 text-[11px] tracking-[0.2em] uppercase",
            dark ? "bg-gold text-narvya" : "bg-narvya text-ivory",
          )}
        >
          Subscribe
        </button>
      </div>
      <p className={cn("mt-3 text-xs leading-relaxed", dark ? "text-ivory/60" : "text-muted")} role="status">
        {message || "Your address stays in this browser until a mailing service is connected. It is not sent to a server."}
      </p>
    </form>
  );
}
