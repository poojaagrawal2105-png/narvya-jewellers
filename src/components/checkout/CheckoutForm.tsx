"use client";

import { useState } from "react";
import Link from "next/link";
import { CartLines, EmptyBag, Totals } from "@/components/cart/CartSummary";
import { useStore } from "@/context/store";
import { indianStates } from "@/lib/india";

type Fields = {
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pin: string;
  payment: "" | "razorpay" | "cod";
};

const empty: Fields = { name: "", phone: "", email: "", address: "", city: "", state: "", pin: "", payment: "" };

export function CheckoutForm() {
  const { ready, summary } = useStore();
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [status, setStatus] = useState("");
  const [pending, setPending] = useState(false);

  function set<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  function validate() {
    const next: Partial<Record<keyof Fields, string>> = {};
    if (fields.name.trim().length < 2) next.name = "Enter the name for this delivery.";
    if (!/^[6-9]\d{9}$/.test(fields.phone.replace(/\s/g, ""))) next.phone = "Enter a 10-digit mobile number.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) next.email = "Enter a valid email address.";
    if (fields.address.trim().length < 5) next.address = "Enter the delivery address.";
    if (fields.city.trim().length < 2) next.city = "Enter the city.";
    if (!fields.state) next.state = "Choose a state.";
    if (!/^\d{6}$/.test(fields.pin)) next.pin = "Enter a 6-digit PIN code.";
    if (!fields.payment) next.payment = "Choose a payment method.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("");
    if (!validate()) return;
    setPending(true);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: fields,
          items: summary.lines.map((line) => ({
            id: line.product.id,
            variantId: line.variant?.id,
            quantity: line.quantity,
          })),
          payment: fields.payment,
        }),
      });
      const data = (await response.json()) as { message?: string };
      setStatus(data.message || "Checkout could not be completed.");
    } catch {
      setStatus("Checkout could not be completed. No order was created.");
    } finally {
      setPending(false);
    }
  }

  if (!ready) return <p className="px-5 py-20 text-center text-sm text-muted">Preparing checkout…</p>;
  if (!summary.lines.length) return <EmptyBag />;

  return (
    <div className="mx-auto grid max-w-[1440px] gap-12 px-5 py-12 md:px-8 lg:grid-cols-[1.2fr_0.8fr]">
      <form onSubmit={onSubmit} className="space-y-8" noValidate>
        <div>
          <h1 className="font-serif text-5xl text-narvya">Checkout</h1>
          <p className="mt-3 max-w-xl text-sm text-muted">
            Completing this form does not place an order and does not take a payment. Razorpay and cash on delivery stay off until the server can verify them.
          </p>
        </div>
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-2 font-serif text-3xl text-narvya">Contact</legend>
          <Field label="Full name" value={fields.name} error={errors.name} onChange={(value) => set("name", value)} />
          <Field label="Mobile number" value={fields.phone} error={errors.phone} onChange={(value) => set("phone", value)} inputMode="numeric" />
          <div className="sm:col-span-2">
            <Field label="Email" type="email" value={fields.email} error={errors.email} onChange={(value) => set("email", value)} />
          </div>
        </fieldset>
        <fieldset className="grid gap-4 sm:grid-cols-2">
          <legend className="mb-2 font-serif text-3xl text-narvya">Delivery</legend>
          <div className="sm:col-span-2">
            <Field label="Address" value={fields.address} error={errors.address} onChange={(value) => set("address", value)} />
          </div>
          <Field label="City" value={fields.city} error={errors.city} onChange={(value) => set("city", value)} />
          <label className="block text-sm">
            State
            <select value={fields.state} onChange={(event) => set("state", event.target.value)} className="mt-1 w-full border border-line bg-white px-3 py-3">
              <option value="">Select</option>
              {indianStates.map((state) => (
                <option key={state}>{state}</option>
              ))}
            </select>
            {errors.state ? <span className="mt-1 block text-xs text-forest">{errors.state}</span> : null}
          </label>
          <Field label="PIN code" value={fields.pin} error={errors.pin} onChange={(value) => set("pin", value)} inputMode="numeric" />
        </fieldset>
        <fieldset>
          <legend className="font-serif text-3xl text-narvya">Payment</legend>
          <div className="mt-4 space-y-3">
            <PayOption
              name="Razorpay"
              detail="UPI, cards, and netbanking — prepared, not charged."
              checked={fields.payment === "razorpay"}
              onChange={() => set("payment", "razorpay")}
            />
            <PayOption
              name="Cash on delivery"
              detail="Pay when the piece arrives — prepared, not placed as an order."
              checked={fields.payment === "cod"}
              onChange={() => set("payment", "cod")}
            />
          </div>
          {errors.payment ? <p className="mt-2 text-xs text-forest">{errors.payment}</p> : null}
        </fieldset>
        <button type="submit" disabled={pending} className="bg-narvya px-8 py-4 text-[11px] tracking-[0.2em] text-ivory uppercase disabled:opacity-50">
          {pending ? "Checking…" : "Continue"}
        </button>
        <p className="text-xs text-muted">
          No charge is made. <Link href="/cart" className="underline">Return to your bag</Link>.
        </p>
        {status ? (
          <div role="alert" className="border border-gold bg-ivory px-4 py-4 text-sm leading-relaxed">
            {status}
          </div>
        ) : null}
      </form>
      <aside className="h-fit border border-line p-5 lg:sticky lg:top-28">
        <h2 className="font-serif text-3xl text-narvya">Order summary</h2>
        <CartLines compact />
        <Totals />
      </aside>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  inputMode,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  inputMode?: "numeric" | "text" | "email";
}) {
  return (
    <label className="block text-sm">
      {label}
      <input
        type={type}
        inputMode={inputMode}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 w-full border border-line bg-white px-3 py-3 outline-none focus:border-narvya"
      />
      {error ? <span className="mt-1 block text-xs text-forest">{error}</span> : null}
    </label>
  );
}

function PayOption({ name, detail, checked, onChange }: { name: string; detail: string; checked: boolean; onChange: () => void }) {
  return (
    <label className={`block cursor-pointer border px-4 py-4 ${checked ? "border-narvya" : "border-line"}`}>
      <span className="flex items-start gap-3">
        <input type="radio" name="payment" checked={checked} onChange={onChange} className="mt-1" />
        <span>
          <span className="block text-sm">{name}</span>
          <span className="mt-1 block text-xs text-muted">{detail}</span>
        </span>
      </span>
    </label>
  );
}
