import type { Metadata } from "next";
import { CollectionScreen } from "@/components/collection/CollectionScreen";

export const metadata: Metadata = {
  title: "Shop All",
  description: "Shop the full Narvya Jewellers collection of earrings, necklaces, rings, bangles, sets, and mangalsutra.",
  alternates: { canonical: "/shop" },
};

export default function Page() {
  return <CollectionScreen slug="shop" />;
}
