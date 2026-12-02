import type { FilterState } from "./filters";
import type { CategorySlug, Occasion } from "./types";

export type CollectionKind = "category" | "occasion" | "edit";

export type CollectionDef = {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  kind: CollectionKind;
  initialFilters: Partial<FilterState>;
};

export const collections: CollectionDef[] = [
  {
    slug: "shop",
    title: "Shop All",
    description: "The full Narvya edit — earrings, necklaces, rings, bangles, sets, and mangalsutra.",
    image: "/images/bangles-3.jpg",
    imageAlt: "Ornate gold-coloured bangles arranged on a dark cloth",
    href: "/shop",
    kind: "edit",
    initialFilters: {},
  },
  {
    slug: "new-arrivals",
    title: "New Arrivals",
    description: "The latest silhouettes added to the Narvya catalogue.",
    image: "/images/set.jpg",
    imageAlt: "Two delicate necklaces worn with a white shirt",
    href: "/new-arrivals",
    kind: "edit",
    initialFilters: { isNew: true, sort: "newest" },
  },
  {
    slug: "best-sellers",
    title: "Best Sellers",
    description: "Pieces marked as best sellers in the Narvya catalogue.",
    image: "/images/necklace-2.jpg",
    imageAlt: "A gold-coloured necklace set with red stones",
    href: "/best-sellers",
    kind: "edit",
    initialFilters: { isBestSeller: true, sort: "bestselling" },
  },
  {
    slug: "offers",
    title: "Offers",
    description: "Pieces currently listed below their original price. Nothing here is discounted unless the catalogue says so.",
    image: "/images/hero.jpg",
    imageAlt: "Twisted gold-coloured hoop earrings",
    href: "/collections/offers",
    kind: "edit",
    initialFilters: { onOffer: true },
  },
  {
    slug: "earrings",
    title: "Earrings",
    description: "Hoops, drops, and chandeliers — pairs shaped for daylight and for the evening.",
    image: "/images/hero.jpg",
    imageAlt: "Twisted gold-coloured hoop earrings",
    href: "/collections/earrings",
    kind: "category",
    initialFilters: { categories: ["earrings" satisfies CategorySlug] },
  },
  {
    slug: "necklaces",
    title: "Necklaces",
    description: "Chains, collars, and strands that sit at the collarbone or fall a little longer.",
    image: "/images/kundan.jpg",
    imageAlt: "A wide collar necklace of red and clear stones",
    href: "/collections/necklaces",
    kind: "category",
    initialFilters: { categories: ["necklaces"] },
  },
  {
    slug: "rings",
    title: "Rings",
    description: "Bands, cocktail rings, and a stack meant to be worn together.",
    image: "/images/ring-2.jpg",
    imageAlt: "A rose-coloured cocktail ring with a pink centre stone",
    href: "/collections/rings",
    kind: "category",
    initialFilters: { categories: ["rings"] },
  },
  {
    slug: "bracelets",
    title: "Bracelets",
    description: "Chain and line bracelets, worn on their own or beside a stack of bangles.",
    image: "/images/bracelet-2.jpg",
    imageAlt: "A rose-coloured scroll bracelet",
    href: "/collections/bracelets",
    kind: "category",
    initialFilters: { categories: ["bracelets"] },
  },
  {
    slug: "pendants",
    title: "Pendants",
    description: "Small forms meant to be worn close, on a fine chain.",
    image: "/images/earrings-3.jpg",
    imageAlt: "A silver-coloured open heart pendant",
    href: "/collections/pendants",
    kind: "category",
    initialFilters: { categories: ["pendants"] },
  },
  {
    slug: "bangles",
    title: "Bangles",
    description: "Stacks and carved pairs, for a wedding week or a festive evening.",
    image: "/images/bangles-1.jpg",
    imageAlt: "Gold-coloured bangles worn with a silk sari",
    href: "/collections/bangles",
    kind: "category",
    initialFilters: { categories: ["bangles"] },
  },
  {
    slug: "jewellery-sets",
    title: "Jewellery Sets",
    description: "Pieces composed to be worn together, from a necklace and earrings to a bridal edit.",
    image: "/images/bridal-3.jpg",
    imageAlt: "A bridal look with a maang tikka, jhumkas, and a pearl choker",
    href: "/collections/jewellery-sets",
    kind: "category",
    initialFilters: { categories: ["jewellery-sets"] },
  },
  {
    slug: "mangalsutra",
    title: "Mangalsutra",
    description: "Mangalsutra designs with a black-bead line, for the ceremony and for the days after.",
    image: "/images/bridal-1.jpg",
    imageAlt: "A black-bead mangalsutra with two round pendants",
    href: "/collections/mangalsutra",
    kind: "category",
    initialFilters: { categories: ["mangalsutra"] },
  },
  {
    slug: "everyday",
    title: "Everyday Elegance",
    description: "Pieces with an easy weight — hoops, fine chains, and a band you forget you are wearing.",
    image: "/images/set.jpg",
    imageAlt: "Fine necklaces worn in daylight",
    href: "/collections/everyday",
    kind: "occasion",
    initialFilters: { occasions: ["Everyday" satisfies Occasion] },
  },
  {
    slug: "wedding",
    title: "Wedding Collection",
    description: "Sets, a mangalsutra, pearls, and rings gathered for a wedding week.",
    image: "/images/bridal-3.jpg",
    imageAlt: "A woman in bridal jewellery",
    href: "/collections/wedding",
    kind: "occasion",
    initialFilters: { occasions: ["Wedding"] },
  },
  {
    slug: "festive",
    title: "Festive Jewellery",
    description: "Colour and carving for the evenings that ask for a little more.",
    image: "/images/bangles-1.jpg",
    imageAlt: "Bangles worn with a festive sari",
    href: "/collections/festive",
    kind: "occasion",
    initialFilters: { occasions: ["Festive"] },
  },
  {
    slug: "party",
    title: "Party Wear",
    description: "Chandeliers, collars, and cocktail rings for a room with low light.",
    image: "/images/earrings-1.jpg",
    imageAlt: "Blue chandelier earrings",
    href: "/collections/party",
    kind: "occasion",
    initialFilters: { occasions: ["Party"] },
  },
  {
    slug: "office",
    title: "Office Wear",
    description: "Quiet pieces that sit well with a shirt, a blazer, or a simple sari.",
    image: "/images/earrings-2.jpg",
    imageAlt: "Heart-shaped drop earrings",
    href: "/collections/office",
    kind: "occasion",
    initialFilters: { occasions: ["Office"] },
  },
  {
    slug: "gifting",
    title: "Gifting Collection",
    description: "Pendants, pearls, hoops, and stacks chosen as gifts.",
    image: "/images/flatlay.jpg",
    imageAlt: "A pearl strand in a gift box",
    href: "/gifts",
    kind: "occasion",
    initialFilters: { occasions: ["Gifting"] },
  },
];

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

export const categoryCollections = collections.filter((collection) => collection.kind === "category");
export const occasionCollections = collections.filter((collection) => collection.kind === "occasion");
