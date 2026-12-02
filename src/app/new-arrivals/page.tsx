import type { Metadata } from "next";
import { CollectionScreen } from "@/components/collection/CollectionScreen";

export const metadata: Metadata = {
  title: "New Arrivals",
  description: "The latest jewellery added to the Narvya Jewellers catalogue.",
  alternates: { canonical: "/new-arrivals" },
};

export default function Page() {
  return <CollectionScreen slug="new-arrivals" />;
}
