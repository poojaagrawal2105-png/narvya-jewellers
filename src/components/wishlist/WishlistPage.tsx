"use client";

import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { useStore } from "@/context/store";
import { getProductById } from "@/lib/catalog";

export function WishlistPage() {
  const { ready, wishlist } = useStore();
  const products = wishlist.map((id) => getProductById(id)).filter((product) => product !== undefined);

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-8">
      <h1 className="font-serif text-5xl text-narvya md:text-6xl">Wishlist</h1>
      <p className="mt-3 max-w-xl text-sm text-muted">Saved in this browser, so the list is here when you come back on this device.</p>
      {!ready ? <p className="mt-10 text-sm text-muted">Opening your wishlist…</p> : null}
      {ready && products.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-serif text-4xl text-narvya">Nothing saved yet</p>
          <Link href="/shop" className="mt-8 inline-flex bg-narvya px-7 py-3.5 text-[11px] tracking-[0.22em] text-ivory uppercase">
            Shop the collection
          </Link>
        </div>
      ) : null}
      {ready && products.length > 0 ? (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} wishlistMode />
          ))}
        </div>
      ) : null}
    </div>
  );
}
