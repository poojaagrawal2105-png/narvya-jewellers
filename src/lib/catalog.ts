import { categoryLabels } from "./labels";
import { products } from "./products";
import type { Product } from "./types";

/**
 * Storefront catalog.
 * This demo reads src/lib/products.ts.
 * Replace these functions with Prisma queries when DATABASE_URL is configured.
 * UI components should keep calling this module, not the raw array.
 */

export function getPublishedProducts(): Product[] {
  return products.filter((product) => product.published);
}

export function getProductBySlug(slug: string) {
  return getPublishedProducts().find((product) => product.slug === slug);
}

export function getProductById(id: string) {
  return getPublishedProducts().find((product) => product.id === id);
}

export function getRelated(product: Product, limit = 4) {
  const sameCategory = getPublishedProducts().filter(
    (item) => item.category === product.category && item.id !== product.id,
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const more = getPublishedProducts().filter(
    (item) => item.id !== product.id && !sameCategory.some((related) => related.id === item.id),
  );
  return [...sameCategory, ...more].slice(0, limit);
}

export function searchProducts(query: string) {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  return getPublishedProducts().filter((product) => {
    const haystack = [
      product.name,
      product.description,
      product.category,
      categoryLabels[product.category],
      product.jewelleryType,
      product.colour,
      product.sku,
      ...product.occasion,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(needle);
  });
}
