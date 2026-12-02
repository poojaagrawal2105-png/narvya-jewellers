import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { story } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: "About Narvya Jewellers, a jewellery house for ordinary hours and occasions worth remembering.",
  alternates: { canonical: "/about" },
};

export default function Page() {
  return (
    <article>
      <section className="bg-narvya px-5 py-16 text-ivory md:px-8 md:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-[11px] tracking-[0.28em] text-gold uppercase">{story.eyebrow}</p>
          <h1 className="mt-4 font-serif text-5xl leading-tight md:text-7xl">{story.title}</h1>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-16 md:px-8 lg:grid-cols-2">
        <div className="relative min-h-[420px] bg-ivory">
          <Image src={story.image} alt={story.imageAlt} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <div className="max-w-xl">
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-base leading-relaxed text-ink/80 first:mt-0">
              {paragraph}
            </p>
          ))}
          <h2 className="mt-10 font-serif text-4xl text-narvya">How to shop the edit</h2>
          <p className="mt-4 text-sm leading-relaxed text-ink/80">
            Browse by category, occasion, or the pieces marked new, best selling, or on offer. Prices are the selling prices in the catalogue. A bag, a wishlist, and checkout are ready on this device. An order is created only when payment verification is switched on.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/shop">Shop the collection</Button>
            <Button href="/contact" variant="outline">Contact</Button>
          </div>
        </div>
      </section>
    </article>
  );
}
