import { getProductById } from "./catalog";
import { formatPrice } from "./format";
import { coupons, shipping } from "./site";
import type { CartLine, Coupon, Product, Variant } from "./types";

export type ResolvedLine = {
  key: string;
  product: Product;
  variant?: Variant;
  quantity: number;
  lineTotal: number;
};

export type CartSummary = {
  lines: ResolvedLine[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  coupon: Coupon | null;
  couponMessage: string;
};

export function lineKey(productId: string, variantId?: string) {
  return `${productId}:${variantId ?? "default"}`;
}

export function resolveCart(cart: CartLine[], couponCode: string | null): CartSummary {
  const lines: ResolvedLine[] = [];

  for (const line of cart) {
    const product = getProductById(line.productId);
    if (!product || product.stock <= 0) continue;
    const variant = line.variantId ? product.variants.find((item) => item.id === line.variantId) : undefined;
    if (line.variantId && (!variant || !variant.available)) continue;
    const quantity = Math.max(1, Math.min(product.stock, line.quantity));
    lines.push({
      key: lineKey(product.id, variant?.id),
      product,
      variant,
      quantity,
      lineTotal: product.price * quantity,
    });
  }

  const subtotal = lines.reduce((sum, line) => sum + line.lineTotal, 0);
  const coupon = couponCode ? coupons.find((item) => item.code.toLowerCase() === couponCode.toLowerCase()) ?? null : null;

  let discount = 0;
  let couponMessage = "";
  if (couponCode && !coupon) {
    couponMessage = "This code is not recognised.";
  } else if (coupon && subtotal < coupon.minSubtotal) {
    couponMessage = `Add ${formatPrice(coupon.minSubtotal - subtotal)} more to use ${coupon.code}.`;
  } else if (coupon) {
    discount = coupon.type === "percent" ? Math.round((subtotal * coupon.value) / 100) : coupon.value;
    discount = Math.min(discount, subtotal);
    couponMessage = coupon.description;
  }

  const afterDiscount = Math.max(0, subtotal - discount);
  const shippingFee = afterDiscount === 0 ? 0 : afterDiscount >= shipping.freeAbove ? 0 : shipping.fee;
  const total = afterDiscount + shippingFee;

  return {
    lines,
    subtotal,
    discount,
    shipping: shippingFee,
    total,
    coupon: discount > 0 ? coupon : null,
    couponMessage,
  };
}
