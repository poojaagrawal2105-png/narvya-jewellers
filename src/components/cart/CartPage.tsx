"use client";

import { CartLines, EmptyBag, Totals } from "@/components/cart/CartSummary";
import { useStore } from "@/context/store";
import Link from "next/link";

export function CartPage() {
  const { ready, summary } = useStore();

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-8">
      <h1 className="font-serif text-5xl text-narvya md:text-6xl">Your Bag</h1>
      {!ready ? <p className="mt-10 text-sm text-muted">Opening your bag…</p> : null}
      {ready && summary.lines.length === 0 ? <EmptyBag /> : null}
      {ready && summary.lines.length > 0 ? (
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.4fr_0.7fr]">
          <CartLines />
          <aside className="h-fit border border-line p-5 lg:sticky lg:top-28">
            <h2 className="font-serif text-3xl text-narvya">Summary</h2>
            <Totals />
            <Link href="/checkout" className="mt-5 flex justify-center bg-narvya py-3.5 text-[11px] tracking-[0.2em] text-ivory uppercase">
              Checkout
            </Link>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
