export type CategorySlug =
  | "earrings"
  | "necklaces"
  | "rings"
  | "bracelets"
  | "pendants"
  | "bangles"
  | "jewellery-sets"
  | "mangalsutra";

export type Occasion = "Everyday" | "Wedding" | "Festive" | "Party" | "Office" | "Gifting";

export type Colour = "Gold" | "Silver" | "Rose" | "Pearl" | "Blue";

export type JewelleryType =
  | "Hoops"
  | "Drops"
  | "Chandeliers"
  | "Pendant Necklace"
  | "Choker"
  | "Chain"
  | "Strand"
  | "Band"
  | "Cocktail Ring"
  | "Stacking Ring"
  | "Chain Bracelet"
  | "Line Bracelet"
  | "Pendant"
  | "Bangle"
  | "Necklace Set"
  | "Mangalsutra";

export type ProductImage = {
  src: string;
  alt: string;
};

export type Variant = {
  id: string;
  label: string;
  group: "Size" | "Length";
  available: boolean;
};

export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string;
  category: CategorySlug;
  jewelleryType: JewelleryType;
  colour: Colour;
  /** Publish only after the material has been verified. Demo pieces leave this empty. */
  material?: string;
  occasion: Occasion[];
  price: number;
  compareAtPrice?: number;
  images: ProductImage[];
  variants: Variant[];
  stock: number;
  sku: string;
  featured: boolean;
  isNew: boolean;
  isBestSeller: boolean;
  published: boolean;
  createdAt: string;
  bestSellerRank?: number;
};

export type CartLine = {
  productId: string;
  variantId?: string;
  quantity: number;
};

export type Coupon = {
  code: string;
  type: "percent" | "fixed";
  value: number;
  minSubtotal: number;
  description: string;
};
