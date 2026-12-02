import type { Metadata } from "next";
import { WishlistPage } from "@/components/wishlist/WishlistPage";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Pieces you have saved at Narvya Jewellers.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <WishlistPage />;
}
