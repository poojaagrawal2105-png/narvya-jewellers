"use client";

import { useState } from "react";
import Link from "next/link";
import { contact } from "@/lib/site";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setStatus("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          phone: form.get("phone"),
          message: form.get("message"),
        }),
      });
      const data = (await response.json()) as { message?: string };
      setStatus(data.message || "The message was not sent.");
    } catch {
      setStatus("The message was not sent.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block text-sm">
        Name
        <input name="name" required className="mt-1 w-full border border-line px-3 py-3" />
      </label>
      <label className="block text-sm">
        Email
        <input name="email" type="email" required className="mt-1 w-full border border-line px-3 py-3" />
      </label>
      <label className="block text-sm">
        Mobile
        <input name="phone" className="mt-1 w-full border border-line px-3 py-3" />
      </label>
      <label className="block text-sm">
        Message
        <textarea name="message" required rows={5} className="mt-1 w-full border border-line px-3 py-3" />
      </label>
      <button type="submit" disabled={pending} className="bg-narvya px-7 py-3 text-[11px] tracking-[0.18em] text-ivory uppercase disabled:opacity-50">
        {pending ? "Sending…" : "Send message"}
      </button>
      {status ? (
        <p role="alert" className="border border-gold bg-ivory px-4 py-3 text-sm">
          {status} You can also write to <a className="underline" href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>
      ) : null}
    </form>
  );
}

export function TrackOrderForm() {
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    try {
      const response = await fetch("/api/track-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderNumber: form.get("order"), phone: form.get("phone") }),
      });
      const data = (await response.json()) as { message?: string };
      setStatus(data.message || "No order was found.");
    } catch {
      setStatus("No order was found.");
    } finally {
      setPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-lg space-y-4">
      <label className="block text-sm">
        Order number
        <input name="order" required className="mt-1 w-full border border-line px-3 py-3" />
      </label>
      <label className="block text-sm">
        Mobile number
        <input name="phone" required className="mt-1 w-full border border-line px-3 py-3" />
      </label>
      <button type="submit" disabled={pending} className="bg-narvya px-7 py-3 text-[11px] tracking-[0.18em] text-ivory uppercase disabled:opacity-50">
        {pending ? "Checking…" : "Track order"}
      </button>
      {status ? <p role="status" className="border border-gold bg-ivory px-4 py-3 text-sm">{status}</p> : null}
    </form>
  );
}

export function FaqList({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item, index) => (
        <div key={item.question}>
          <button
            type="button"
            className="flex w-full items-center justify-between gap-4 py-5 text-left"
            aria-expanded={open === index}
            onClick={() => setOpen((current) => (current === index ? null : index))}
          >
            <span className="font-serif text-2xl text-narvya">{item.question}</span>
            <span className="text-gold-deep">{open === index ? "–" : "+"}</span>
          </button>
          {open === index ? <p className="pb-5 text-sm leading-relaxed text-ink/80">{item.answer}</p> : null}
        </div>
      ))}
    </div>
  );
}

export function AccountLinks() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {[
        { href: "/wishlist", title: "Wishlist", body: "Pieces saved in this browser." },
        { href: "/track-order", title: "Track an order", body: "Look up an order once fulfilment is connected." },
        { href: "/contact", title: "Write to us", body: "Questions about a piece or a size." },
      ].map((item) => (
        <Link key={item.href} href={item.href} className="border border-line p-6 hover:border-narvya">
          <h2 className="font-serif text-3xl text-narvya">{item.title}</h2>
          <p className="mt-2 text-sm text-muted">{item.body}</p>
        </Link>
      ))}
    </div>
  );
}
