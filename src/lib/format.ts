import type { Product } from "./types";

export function formatPrice(value: number) {
  const digits = Math.round(value).toString();
  const grouped =
    digits.length <= 3
      ? digits
      : `${digits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",")},${digits.slice(-3)}`;
  return `₹${grouped}`;
}

export function discountPercent(price: number, compareAt?: number) {
  if (!compareAt || compareAt <= price) return null;
  return Math.round(((compareAt - price) / compareAt) * 100);
}

export function isOnOffer(product: Pick<Product, "price" | "compareAtPrice">) {
  return discountPercent(product.price, product.compareAtPrice) !== null;
}

export function cn(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" ");
}
