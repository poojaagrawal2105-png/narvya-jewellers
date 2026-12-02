import type { Metadata } from "next";
import { HomePage } from "@/components/home/HomePage";

export const metadata: Metadata = {
  title: { absolute: "Narvya Jewellers | Official Jewellery Store" },
  description:
    "Narvya Jewellers — shop earrings, necklaces, rings, bangles, mangalsutra, and gifts. The official Narvya jewellery store.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Narvya Jewellers | Official Jewellery Store",
    description:
      "Narvya Jewellers — shop earrings, necklaces, rings, bangles, mangalsutra, and gifts. The official Narvya jewellery store.",
    url: "/",
  },
};

export default function Page() {
  return <HomePage />;
}
