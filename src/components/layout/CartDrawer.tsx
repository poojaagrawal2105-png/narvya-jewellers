"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { CartLines, EmptyBag, Totals } from "@/components/cart/CartSummary";
import { useStore } from "@/context/store";

export function CartDrawer() {
  const { cartOpen, closeCart, summary, ready } = useStore();
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {cartOpen ? (
        <>
          <motion.button
            type="button"
            aria-label="Close bag"
            className="fixed inset-0 z-50 bg-narvya/40"
            onClick={closeCart}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
          />
          <motion.aside
            role="dialog"
            aria-label="Shopping bag"
            className="fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col bg-paper shadow-2xl"
            initial={reduce ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduce ? undefined : { x: "100%" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-serif text-3xl text-narvya">Your Bag</h2>
              <button type="button" aria-label="Close bag" onClick={closeCart} className="p-2">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5">
              {!ready ? <p className="py-10 text-sm text-muted">Opening your bag…</p> : null}
              {ready && summary.lines.length === 0 ? <EmptyBag compact /> : null}
              {ready && summary.lines.length > 0 ? <CartLines compact /> : null}
            </div>
            {ready && summary.lines.length > 0 ? (
              <div className="border-t border-line px-5 py-5">
                <Totals />
                <Link
                  href="/checkout"
                  onClick={closeCart}
                  className="mt-4 flex w-full items-center justify-center bg-narvya py-3.5 text-[11px] tracking-[0.22em] text-ivory uppercase"
                >
                  Checkout
                </Link>
                <Link href="/cart" onClick={closeCart} className="mt-3 block text-center text-[11px] tracking-[0.18em] text-muted uppercase">
                  View bag
                </Link>
              </div>
            ) : null}
          </motion.aside>
        </>
      ) : null}
    </AnimatePresence>
  );
}
