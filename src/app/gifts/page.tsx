import type { Metadata } from "next";
import { CollectionScreen } from "@/components/collection/CollectionScreen";

export const metadata: Metadata = {
  title: "Gifts",
  description: "Jewellery gifts from Narvya Jewellers, from pendants and pearls to stacks and sets.",
  alternates: { canonical: "/gifts" },
};

export default function Page() {
  return <CollectionScreen slug="gifting" />;
}
