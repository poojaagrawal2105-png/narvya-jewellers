import type { Metadata } from "next";
import { TrackOrderForm } from "@/components/content/SimpleForms";

export const metadata: Metadata = {
  title: "Track Order",
  description: "Track a Narvya Jewellers order once fulfilment is connected.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8">
      <p className="text-[11px] tracking-[0.28em] text-gold-deep uppercase">Orders</p>
      <h1 className="mt-3 font-serif text-5xl text-narvya md:text-6xl">Track an order</h1>
      <p className="mt-4 max-w-xl text-sm text-muted">
        Enter an order number and the mobile number used at checkout. Tracking stays empty until orders are stored. This page will not invent a delivery status.
      </p>
      <div className="mt-8">
        <TrackOrderForm />
      </div>
    </div>
  );
}
