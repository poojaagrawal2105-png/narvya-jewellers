"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useStore } from "@/context/store";
import { formatPrice } from "@/lib/format";
import { shipping } from "@/lib/site";

export function CartLines({ compact = false }: { compact?: boolean }) {
  const { summary, setQuantity, removeFromCart } = useStore();

  if (!summary.lines.length) return null;

  return (
    <ul className="divide-y divide-line">
      {summary.lines.map((line) => (
        <li key={line.key} className="flex gap-4 py-5">
          <Link href={`/products/${line.product.slug}`} className="relative h-24 w-20 shrink-0 bg-ivory">
            <Image src={line.product.images[0].src} alt="" fill className="object-cover" sizes="80px" />
          </Link>
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <div>
                <Link href={`/products/${line.product.slug}`} className="font-serif text-xl leading-tight hover:text-forest">
                  {line.product.name}
                </Link>
                {line.variant ? <p className="mt-1 text-xs tracking-wide text-muted uppercase">{line.variant.label}</p> : null}
              </div>
              <p className="text-sm">{formatPrice(line.lineTotal)}</p>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <div className="inline-flex items-center border border-line">
                <button
                  type="button"
                  aria-label={`Decrease quantity of ${line.product.name}`}
                  className="px-2 py-1"
                  onClick={() => setQuantity(line.product.id, line.variant?.id, line.quantity - 1)}
                  disabled={line.quantity <= 1}
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-8 text-center text-sm">{line.quantity}</span>
                <button
                  type="button"
                  aria-label={`Increase quantity of ${line.product.name}`}
                  className="px-2 py-1"
                  onClick={() => setQuantity(line.product.id, line.variant?.id, line.quantity + 1)}
                  disabled={line.quantity >= line.product.stock}
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => removeFromCart(line.product.id, line.variant?.id)}
                className="inline-flex items-center gap-1 text-[11px] tracking-[0.14em] text-muted uppercase hover:text-narvya"
              >
                <Trash2 className="h-3.5 w-3.5" />
                {compact ? <span className="sr-only">Remove</span> : "Remove"}
              </button>
            </div>
            {line.product.stock <= 4 ? <p className="mt-2 text-xs text-gold-deep">Only {line.product.stock} left</p> : null}
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Totals({ showCoupon = true }: { showCoupon?: boolean }) {
  const { summary, applyCoupon, removeCoupon, couponCode } = useStore();
  const [code, setCode] = useState("");
  const [note, setNote] = useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const result = applyCoupon(code);
    setNote(result.message);
  }

  return (
    <div>
      {showCoupon ? (
        <form onSubmit={submit} className="border-t border-line pt-4">
          <label htmlFor="coupon" className="text-[11px] tracking-[0.18em] uppercase text-muted">
            Coupon
          </label>
          <div className="mt-2 flex gap-2">
            <input
              id="coupon"
              value={code}
              onChange={(event) => setCode(event.target.value)}
              placeholder="Enter code"
              className="w-full border border-line bg-white px-3 py-2 text-sm outline-none focus:border-narvya"
            />
            <button type="submit" className="bg-narvya px-4 text-[11px] tracking-[0.16em] text-ivory uppercase">
              Apply
            </button>
          </div>
          {couponCode ? (
            <button type="button" onClick={removeCoupon} className="mt-2 text-xs text-muted underline">
              Remove {couponCode}
            </button>
          ) : null}
          {note || summary.couponMessage ? <p className="mt-2 text-xs text-forest">{note || summary.couponMessage}</p> : null}
        </form>
      ) : null}
      <dl className="mt-5 space-y-2 text-sm">
        <Row label="Subtotal" value={formatPrice(summary.subtotal)} />
        <Row label="Discount" value={summary.discount ? `− ${formatPrice(summary.discount)}` : formatPrice(0)} />
        <Row
          label="Shipping"
          value={summary.shipping === 0 ? "Complimentary" : formatPrice(summary.shipping)}
        />
      </dl>
      <p className="mt-2 text-xs text-muted">
        Complimentary {shipping.label.toLowerCase()} from {formatPrice(shipping.freeAbove)}. Shipping is calculated after any coupon.
      </p>
      <div className="mt-4 flex items-baseline justify-between border-t border-line pt-4">
        <span className="text-[11px] tracking-[0.18em] uppercase">Total</span>
        <span className="font-serif text-3xl">{formatPrice(summary.total)}</span>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4">
      <dt className="text-muted">{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}

export function EmptyBag({ compact = false }: { compact?: boolean }) {
  return (
    <div className={compact ? "py-16 text-center" : "py-20 text-center"}>
      <p className="font-serif text-4xl text-narvya">Your bag is empty</p>
      <p className="mx-auto mt-3 max-w-sm text-sm text-muted">When a piece feels right, it will wait for you here.</p>
      <Link href="/shop" className="mt-8 inline-flex bg-narvya px-7 py-3.5 text-[11px] tracking-[0.22em] text-ivory uppercase">
        Shop the collection
      </Link>
    </div>
  );
}
