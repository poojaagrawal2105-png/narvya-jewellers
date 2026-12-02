import type { MetadataRoute } from "next";
import { getPublishedProducts } from "@/lib/catalog";
import { collections } from "@/lib/collections";
import { absoluteUrl } from "@/lib/site";

const pages = ["/", "/about", "/contact", "/faqs", "/shipping-policy", "/return-policy", "/privacy-policy", "/terms"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    ...pages.map((path) => ({
      url: absoluteUrl(path),
      lastModified: now,
      changeFrequency: path === "/" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "/" ? 1 : 0.4,
    })),
    ...collections.map((collection) => ({
      url: absoluteUrl(collection.href),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: collection.href === "/shop" ? 0.9 : 0.8,
    })),
    ...getPublishedProducts().map((product) => ({
      url: absoluteUrl(`/products/${product.slug}`),
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
