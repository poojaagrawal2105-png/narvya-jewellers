import type { Metadata } from "next";
import { CollectionScreen } from "@/components/collection/CollectionScreen";

export const metadata: Metadata = {
  title: "Best Sellers",
  description: "Best-selling jewellery from the Narvya Jewellers catalogue.",
  alternates: { canonical: "/best-sellers" },
};

export default function Page() {
  return <CollectionScreen slug="best-sellers" />;
}
