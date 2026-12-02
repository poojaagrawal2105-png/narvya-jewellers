import { isOnOffer } from "./format";
import type { Occasion, Product } from "./types";

export type SortKey = "featured" | "newest" | "price-asc" | "price-desc" | "bestselling";

export type FilterState = {
  categories: string[];
  types: string[];
  colours: string[];
  materials: string[];
  occasions: string[];
  availability: "all" | "in" | "out";
  onOffer: boolean;
  isNew: boolean;
  isBestSeller: boolean;
  priceMin: string;
  priceMax: string;
  sort: SortKey;
};

export function createFilters(initial?: Partial<FilterState>): FilterState {
  return {
    categories: [],
    types: [],
    colours: [],
    materials: [],
    occasions: [],
    availability: "all",
    onOffer: false,
    isNew: false,
    isBestSeller: false,
    priceMin: "",
    priceMax: "",
    sort: "featured",
    ...initial,
  };
}

function sortProducts(list: Product[], sort: SortKey) {
  const copy = [...list];
  switch (sort) {
    case "newest":
      return copy.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    case "price-asc":
      return copy.sort((a, b) => a.price - b.price);
    case "price-desc":
      return copy.sort((a, b) => b.price - a.price);
    case "bestselling":
      return copy.sort(
        (a, b) => (a.bestSellerRank ?? 999) - (b.bestSellerRank ?? 999) || a.name.localeCompare(b.name),
      );
    default:
      return copy.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) ||
          (a.bestSellerRank ?? 999) - (b.bestSellerRank ?? 999) ||
          a.name.localeCompare(b.name),
      );
  }
}

export function applyFilters(products: Product[], filters: FilterState) {
  const min = filters.priceMin === "" ? null : Number(filters.priceMin);
  const max = filters.priceMax === "" ? null : Number(filters.priceMax);

  const filtered = products.filter((product) => {
    if (filters.categories.length && !filters.categories.includes(product.category)) return false;
    if (filters.types.length && !filters.types.includes(product.jewelleryType)) return false;
    if (filters.colours.length && !filters.colours.includes(product.colour)) return false;
    if (filters.materials.length && !filters.materials.includes(product.material ?? "")) return false;
    if (filters.occasions.length && !filters.occasions.some((item) => product.occasion.includes(item as Occasion))) {
      return false;
    }
    if (filters.availability === "in" && product.stock <= 0) return false;
    if (filters.availability === "out" && product.stock > 0) return false;
    if (filters.onOffer && !isOnOffer(product)) return false;
    if (filters.isNew && !product.isNew) return false;
    if (filters.isBestSeller && !product.isBestSeller) return false;
    if (min !== null && !Number.isNaN(min) && product.price < min) return false;
    if (max !== null && !Number.isNaN(max) && product.price > max) return false;
    return true;
  });

  return sortProducts(filtered, filters.sort);
}
