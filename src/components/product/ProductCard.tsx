"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/store";
import { discountPercent, formatPrice, cn } from "@/lib/format";
import { categoryLabels } from "@/lib/labels";
import type { Product } from "@/lib/types";

export function ProductCard({
  product,
  priority = false,
  wishlistMode = false,
}: {
  product: Product;
  priority?: boolean;
  wishlistMode?: boolean;
}) {
  const { addToCart, toggleWishlist, isWishlisted, removeFromWishlist, moveWishlistToCart } = useStore();
  const saved = isWishlisted(product.id);
  const discount = discountPercent(product.price, product.compareAtPrice);
  const soldOut = product.stock <= 0;

  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
        <Link href={`/products/${product.slug}`} className="absolute inset-0">
          <Image
            src={product.images[0].src}
            alt={product.images[0].alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 25vw, 50vw"
            className={cn(
              "object-cover transition duration-700 group-hover:scale-[1.04]",
              product.images[1] && "group-hover:opacity-0",
            )}
          />
          {product.images[1] ? (
            <Image
              src={product.images[1].src}
              alt=""
              fill
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover opacity-0 transition duration-700 group-hover:opacity-100"
            />
          ) : null}
        </Link>
        <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-col gap-2">
          {discount ? (
            <span className="pointer-events-none bg-narvya px-2.5 py-1 text-[10px] tracking-[0.18em] text-ivory uppercase">
              Sale
            </span>
          ) : null}
          {soldOut ? (
            <span className="bg-paper/95 px-2.5 py-1 text-[10px] tracking-[0.18em] text-narvya uppercase">Sold out</span>
          ) : null}
        </div>
        <button
          type="button"
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
          aria-pressed={saved}
          onClick={() => toggleWishlist(product.id)}
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-paper/90 text-narvya transition hover:text-gold-deep"
        >
          <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
        </button>
        <div className="absolute inset-x-3 bottom-3 z-10 translate-y-0 md:pointer-events-none md:translate-y-3 md:opacity-0 md:transition md:duration-300 md:group-hover:pointer-events-auto md:group-hover:translate-y-0 md:group-hover:opacity-100">
          {wishlistMode ? (
            <button
              type="button"
              disabled={soldOut}
              onClick={() => moveWishlistToCart(product.id)}
              className="w-full bg-narvya py-3 text-[11px] tracking-[0.18em] text-ivory uppercase disabled:opacity-50"
            >
              {soldOut ? "Sold out" : "Move to bag"}
            </button>
          ) : (
            <button
              type="button"
              disabled={soldOut}
              onClick={() => addToCart(product.id)}
              className="w-full bg-paper/95 py-3 text-[11px] tracking-[0.18em] text-narvya uppercase disabled:opacity-50"
            >
              {soldOut ? "Sold out" : "Quick add"}
            </button>
          )}
        </div>
      </div>
      <div className="px-1 pt-4 text-center">
        <p className="text-[10px] tracking-[0.22em] text-muted uppercase">{categoryLabels[product.category]}</p>
        <h3 className="mt-1 font-serif text-xl text-ink md:text-2xl">
          <Link href={`/products/${product.slug}`} className="hover:text-forest">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex flex-wrap items-baseline justify-center gap-x-2 text-sm">
          <span>{formatPrice(product.price)}</span>
          {product.compareAtPrice && product.compareAtPrice > product.price ? (
            <span className="text-muted line-through">{formatPrice(product.compareAtPrice)}</span>
          ) : null}
          {discount ? <span className="text-forest">{discount}% off</span> : null}
        </p>
        {wishlistMode ? (
          <button
            type="button"
            onClick={() => removeFromWishlist(product.id)}
            className="mt-3 text-[11px] tracking-[0.16em] text-muted uppercase hover:text-narvya"
          >
            Remove
          </button>
        ) : null}
      </div>
    </article>
  );
}
