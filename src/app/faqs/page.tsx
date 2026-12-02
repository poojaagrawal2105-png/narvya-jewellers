import type { Metadata } from "next";
import { FaqList } from "@/components/content/SimpleForms";
import { faqs } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Answers about shipping, returns, sizing, and payments at Narvya Jewellers.",
  alternates: { canonical: "/faqs" },
};

export default function Page() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-14 md:px-8">
      <p className="text-[11px] tracking-[0.28em] text-gold-deep uppercase">Help</p>
      <h1 className="mt-3 font-serif text-5xl text-narvya md:text-6xl">Questions</h1>
      <div className="mt-10">
        <FaqList items={faqs} />
      </div>
    </div>
  );
}
