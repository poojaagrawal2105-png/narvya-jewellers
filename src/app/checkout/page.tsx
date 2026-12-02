import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Delivery details for a Narvya Jewellers order. Payments are not taken until server verification is enabled.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <CheckoutForm />;
}
