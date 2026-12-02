import type { CategorySlug, Colour } from "./types";

export const categoryLabels: Record<CategorySlug, string> = {
  earrings: "Earrings",
  necklaces: "Necklaces",
  rings: "Rings",
  bracelets: "Bracelets",
  pendants: "Pendants",
  bangles: "Bangles",
  "jewellery-sets": "Jewellery Sets",
  mangalsutra: "Mangalsutra",
};

export const colourSwatch: Record<Colour, string> = {
  Gold: "#c6a15b",
  Silver: "#cfd2d6",
  Rose: "#c9897b",
  Pearl: "#f3eee4",
  Blue: "#1d4e89",
};

export const container = "mx-auto w-full max-w-[1440px] px-5 md:px-8";
