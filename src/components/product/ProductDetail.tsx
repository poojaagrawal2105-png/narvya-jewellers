"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Heart, X } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { useStore } from "@/context/store";
import { getProductById } from "@/lib/catalog";
import { discountPercent, formatPrice, cn } from "@/lib/format";
import { categoryLabels } from "@/lib/labels";
import { careNotes, policies, sampleStories, shipping } from "@/lib/site";
import type { Product } from "@/lib/types";

export function ProductDetail({ product, related }: { product: Product; related: Product[] }) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted, viewProduct, ready, recentlyViewed } = useStore();
  const [index, setIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [variantId, setVariantId] = useState(product.variants.find((variant) => variant.available)?.id);
  const [origin, setOrigin] = useState("50% 50%");
  const [message, setMessage] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const discount = discountPercent(product.price, product.compareAtPrice);
  const soldOut = product.stock <= 0;
  const saved = isWishlisted(product.id);
  const groups = Array.from(new Set(product.variants.map((variant) => variant.group)));
  const image = product.images[index] ?? product.images[0];

  useEffect(() => {
    viewProduct(product.id);
  }, [product.id, viewProduct]);

  const recent = ready
    ? recentlyViewed
        .map((id) => getProductById(id))
        .filter((item): item is Product => item !== undefined && item.id !== product.id)
        .slice(0, 4)
    : [];

  function add(goToCheckout = false) {
    if (soldOut) return;
    if (product.variants.length && !variantId) {
      setMessage("Choose an available option.");
      return;
    }
    const result = addToCart(product.id, variantId, quantity);
    setMessage(result.message);
    if (result.ok && goToCheckout) router.push("/checkout");
  }

  return (
    <article className="pb-24 lg:pb-0">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-8 md:px-8 lg:grid-cols-2 lg:py-14">
        <div>
          <div
            className="can-zoom relative aspect-[4/5] cursor-zoom-in overflow-hidden bg-ivory"
            onMouseMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              const x = ((event.clientX - rect.left) / rect.width) * 100;
              const y = ((event.clientY - rect.top) / rect.height) * 100;
              setOrigin(`${x}% ${y}%`);
            }}
            onClick={() => dialogRef.current?.showModal()}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              style={{ transformOrigin: origin }}
            />
          </div>
          {product.images.length > 1 ? (
            <div className="mt-3 flex gap-3">
              {product.images.map((item, imageIndex) => (
                <button
                  key={item.src}
                  type="button"
                  aria-label={`Show image ${imageIndex + 1}`}
                  onClick={() => setIndex(imageIndex)}
                  className={cn("relative h-20 w-16 bg-ivory", index === imageIndex ? "ring-1 ring-narvya" : "opacity-70")}
                >
                  <Image src={item.src} alt="" fill className="object-cover" sizes="64px" />
                </button>
              ))}
            </div>
          ) : null}
          <dialog ref={dialogRef} className="max-h-[90vh] max-w-4xl bg-transparent p-0 backdrop:bg-narvya/75">
            <div className="relative">
              <button type="button" aria-label="Close gallery" className="absolute top-3 right-3 z-10 bg-paper p-2" onClick={() => dialogRef.current?.close()}>
                <X className="h-4 w-4" />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={image.src} alt={image.alt} className="max-h-[85vh] w-full object-contain" />
            </div>
          </dialog>
        </div>

        <div>
          <p className="text-[11px] tracking-[0.22em] text-gold-deep uppercase">
            <Link href={`/collections/${product.category}`} className="hover:text-narvya">
              {categoryLabels[product.category]}
            </Link>
          </p>
          <h1 className="mt-3 font-serif text-4xl text-narvya md:text-6xl">{product.name}</h1>
          <p className="mt-2 text-xs tracking-[0.16em] text-muted uppercase">{product.sku}</p>
          <div className="mt-6 flex flex-wrap items-end gap-3">
            <p className="font-serif text-4xl">{formatPrice(product.price)}</p>
            {product.compareAtPrice && product.compareAtPrice > product.price ? (
              <p className="text-muted line-through">{formatPrice(product.compareAtPrice)}</p>
            ) : null}
            {discount ? <p className="text-sm text-forest">{discount}% off</p> : null}
          </div>
          <p className="mt-2 text-xs text-muted">Original price is shown only when this piece is listed below it. Shipping is calculated in the bag.</p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-ink/80">{product.description}</p>

          {groups.map((group) => (
            <fieldset key={group} className="mt-8">
              <legend className="text-[11px] tracking-[0.18em] uppercase text-muted">{group}</legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.variants
                  .filter((variant) => variant.group === group)
                  .map((variant) => (
                    <button
                      key={variant.id}
                      type="button"
                      disabled={!variant.available}
                      aria-pressed={variantId === variant.id}
                      onClick={() => setVariantId(variant.id)}
                      className={cn(
                        "min-w-12 border px-3 py-2 text-sm",
                        variantId === variant.id ? "border-narvya bg-narvya text-ivory" : "border-line",
                        !variant.available && "line-through opacity-40",
                      )}
                    >
                      {variant.label}
                    </button>
                  ))}
              </div>
            </fieldset>
          ))}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center border border-line">
              <button type="button" className="px-3 py-3" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))} disabled={quantity <= 1}>
                −
              </button>
              <span className="min-w-8 text-center">{quantity}</span>
              <button
                type="button"
                className="px-3 py-3"
                aria-label="Increase quantity"
                onClick={() => setQuantity((value) => Math.min(product.stock, value + 1))}
                disabled={soldOut || quantity >= product.stock}
              >
                +
              </button>
            </div>
            <button type="button" disabled={soldOut} onClick={() => add(false)} className="bg-narvya px-8 py-3.5 text-[11px] tracking-[0.2em] text-ivory uppercase disabled:opacity-40">
              {soldOut ? "Sold out" : "Add to bag"}
            </button>
            <button type="button" disabled={soldOut} onClick={() => add(true)} className="border border-narvya px-8 py-3.5 text-[11px] tracking-[0.2em] text-narvya uppercase disabled:opacity-40">
              Buy now
            </button>
            <button
              type="button"
              aria-pressed={saved}
              onClick={() => toggleWishlist(product.id)}
              className="inline-flex items-center gap-2 px-2 py-3 text-[11px] tracking-[0.16em] uppercase"
            >
              <Heart className="h-4 w-4" fill={saved ? "currentColor" : "none"} />
              {saved ? "Saved" : "Save"}
            </button>
          </div>
          {product.stock > 0 && product.stock <= 4 ? <p className="mt-3 text-sm text-gold-deep">Only {product.stock} left</p> : null}
          {message ? <p className="mt-3 text-sm text-forest" role="status">{message}</p> : null}
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[11px] tracking-[0.16em] uppercase">
            <li><Link href="/shipping-policy" className="hover:text-gold-deep">Shipping</Link></li>
            <li><Link href="/return-policy" className="hover:text-gold-deep">Returns</Link></li>
            <li><Link href="/contact" className="hover:text-gold-deep">Questions</Link></li>
          </ul>
        </div>
      </div>

      <section className="border-t border-line">
        <div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-14 md:px-8 lg:grid-cols-2">
          <Info title="Product details">
            <dl className="grid grid-cols-[140px_1fr] gap-y-2 text-sm">
              <dt className="text-muted">SKU</dt><dd>{product.sku}</dd>
              <dt className="text-muted">Category</dt><dd>{categoryLabels[product.category]}</dd>
              <dt className="text-muted">Type</dt><dd>{product.jewelleryType}</dd>
              <dt className="text-muted">Colour</dt><dd>{product.colour}</dd>
              <dt className="text-muted">Occasion</dt><dd>{product.occasion.join(", ")}</dd>
              <dt className="text-muted">Stock</dt><dd>{product.stock > 0 ? `${product.stock} available` : "Sold out"}</dd>
            </dl>
          </Info>
          <Info title="Material information">
            {product.material ? (
              <p>{product.material}</p>
            ) : (
              <p>Material information will be published when it has been verified for this piece. No purity, plating, or stone grade is stated here.</p>
            )}
          </Info>
          <Info title="Size guide">
            {product.variants.length ? (
              <p>Options for this piece: {product.variants.map((variant) => variant.label).join(", ")}.</p>
            ) : (
              <p>This piece is offered without a numbered size.</p>
            )}
            {product.category === "rings" ? (
              <p className="mt-3">Ring sizes are numbered 8, 10, 12, 14, and 16. Compare with a ring that already fits, or measure a comfortable inner circumference with a strip of paper. This is a general guide, not a measured specification of the photograph.</p>
            ) : null}
            {product.category === "bangles" ? (
              <p className="mt-3">Bangle sizes 2.4, 2.6, and 2.8 refer to the usual inner diameter in inches. The wrist must pass through, so the fit is not the same as a clasp bracelet.</p>
            ) : null}
          </Info>
          <Info title="Shipping information">
            <p>
              {shipping.label} is {formatPrice(shipping.fee)}, and complimentary from {formatPrice(shipping.freeAbove)}. A dispatch date is confirmed when fulfilment is connected.
            </p>
            <Link href="/shipping-policy" className="mt-3 inline-block text-[11px] tracking-[0.16em] uppercase text-gold-deep">
              Read the shipping policy
            </Link>
          </Info>
          <Info title="Return policy">
            <p>{policies.returns.sections[0].paragraphs[0]}</p>
            <Link href="/return-policy" className="mt-3 inline-block text-[11px] tracking-[0.16em] uppercase text-gold-deep">
              Read the return policy
            </Link>
          </Info>
          <Info title="Product care">
            <ul className="list-disc space-y-2 pl-4">
              {careNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </Info>
        </div>
      </section>

      <section className="bg-ivory">
        <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-8">
          <p className="text-[11px] tracking-[0.28em] text-gold-deep uppercase">Sample layout</p>
          <h2 className="mt-3 font-serif text-4xl text-narvya">Reviews</h2>
          <p className="mt-3 max-w-2xl text-sm text-muted">
            The notes below are sample content for the layout. They are not reviews from Narvya customers, and this piece has no verified rating.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {sampleStories.map((story) => (
              <blockquote key={story.id} className="border border-line bg-paper p-6">
                <p className="font-serif text-2xl leading-snug">“{story.quote}”</p>
                <footer className="mt-4 text-[11px] tracking-[0.16em] text-muted uppercase">{story.attribution}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <ProductRail title="Related pieces" products={related} />
      {recent.length ? <ProductRail title="Recently viewed" products={recent} /> : null}

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 p-3 backdrop-blur lg:hidden">
        <div className="flex items-center gap-3">
          <div>
            <p className="text-[10px] tracking-[0.16em] text-muted uppercase">Price</p>
            <p className="font-serif text-2xl">{formatPrice(product.price)}</p>
          </div>
          <button type="button" disabled={soldOut} onClick={() => add(false)} className="flex-1 bg-narvya py-3 text-[11px] tracking-[0.18em] text-ivory uppercase disabled:opacity-40">
            {soldOut ? "Sold out" : "Add to bag"}
          </button>
        </div>
      </div>
    </article>
  );
}

function Info({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-serif text-3xl text-narvya">{title}</h2>
      <div className="mt-4 text-sm leading-relaxed text-ink/80">{children}</div>
    </div>
  );
}

function ProductRail({ title, products }: { title: string; products: Product[] }) {
  if (!products.length) return null;
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-14 md:px-8">
      <h2 className="font-serif text-4xl text-narvya">{title}</h2>
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
