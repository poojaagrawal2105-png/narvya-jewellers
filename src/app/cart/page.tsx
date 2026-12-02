import type { Metadata } from "next";
import { CartPage } from "@/components/cart/CartPage";

export const metadata: Metadata = {
  title: "Shopping Cart",
  description: "Review the pieces in your Narvya Jewellers bag.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CartPage />;
}
