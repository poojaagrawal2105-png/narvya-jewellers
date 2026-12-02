import Image from "next/image";
import Link from "next/link";
import { Flower2, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { NewsletterForm } from "@/components/layout/NewsletterForm";
import { ProductCard } from "@/components/product/ProductCard";
import { Button } from "@/components/ui/Button";
import { getPublishedProducts } from "@/lib/catalog";
import { categoryCollections, occasionCollections } from "@/lib/collections";
import { container } from "@/lib/labels";
import { gallery, promotion, sampleStories, story, whyNarvya } from "@/lib/site";

const icons = [Sparkles, Flower2, ShieldCheck, MessageCircle];

export function HomePage() {
  const products = getPublishedProducts();
  const bestSellers = products.filter((product) => product.isBestSeller).sort((a, b) => (a.bestSellerRank ?? 99) - (b.bestSellerRank ?? 99)).slice(0, 8);
  const arrivals = products.filter((product) => product.isNew).sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 4);

  return (
    <>
      <section className="grid min-h-[calc(100vh-7.5rem)] bg-narvya lg:grid-cols-12">
        <div className="order-2 flex flex-col justify-center px-6 py-14 text-ivory md:px-12 lg:order-1 lg:col-span-5 lg:py-20">
          <p className="text-[11px] tracking-[0.35em] text-gold uppercase">Narvya Jewellers</p>
          <h1 className="mt-6 max-w-xl font-serif text-5xl leading-[0.95] md:text-7xl">Elegance That Tells Your Story</h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ivory/80 md:text-lg">
            Discover timeless jewellery crafted to celebrate every moment.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/shop" variant="gold">Shop Collection</Button>
            <Button href="/new-arrivals" variant="outline-light">Explore New Arrivals</Button>
          </div>
        </div>
        <div className="relative order-1 min-h-[420px] lg:order-2 lg:col-span-7">
          <Image
            src="/images/bridal-3.jpg"
            alt="A woman wearing a maang tikka, jhumkas, and a pearl choker"
            fill
            priority
            className="object-cover object-[center_42%]"
            sizes="(min-width: 1024px) 60vw, 100vw"
          />
        </div>
      </section>

      <section className={`${container} py-16 md:py-24`}>
        <SectionHeading eyebrow="The edit" title="Shop by Category" href="/shop" link="Shop all" />
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
          {categoryCollections.map((category) => (
            <Link key={category.slug} href={category.href} className="group relative aspect-[3/4] overflow-hidden bg-narvya">
              <Image src={category.image} alt="" fill sizes="(min-width: 768px) 25vw, 50vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-narvya/80 via-narvya/10 to-transparent" />
              <span className="absolute bottom-4 left-4 right-4 font-serif text-2xl text-ivory md:text-3xl">{category.title}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-24">
        <div className={container}>
          <SectionHeading eyebrow="Most loved" title="Best Sellers" href="/best-sellers" link="View all" />
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
            {bestSellers.map((product, index) => (
              <ProductCard key={product.id} product={product} priority={index < 2} />
            ))}
          </div>
        </div>
      </section>

      {promotion.enabled ? (
        <section className="relative overflow-hidden bg-narvya">
          <Image src={promotion.image} alt="" fill className="object-cover opacity-30" sizes="100vw" />
          <div className="absolute inset-0 bg-narvya/70" />
          <div className={`${container} relative z-10 py-20 text-ivory md:py-28`}>
            <p className="text-[11px] tracking-[0.32em] text-gold uppercase">{promotion.eyebrow}</p>
            <h2 className="mt-4 max-w-3xl font-serif text-5xl leading-none md:text-7xl">{promotion.title}</h2>
            <p className="mt-6 max-w-lg text-ivory/80">{promotion.description}</p>
            <div className="mt-8">
              <Button href={promotion.href} variant="gold">{promotion.cta}</Button>
            </div>
          </div>
        </section>
      ) : null}

      <section className={`${container} py-16 md:py-24`}>
        <SectionHeading eyebrow="Just in" title="New Arrivals" href="/new-arrivals" link="View all" />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <Link href={`/products/${arrivals[0]?.slug ?? "aurelian-hoops"}`} className="group relative min-h-[460px] overflow-hidden bg-ivory">
            {arrivals[0] ? (
              <>
                <Image src={arrivals[0].images[0].src} alt={arrivals[0].images[0].alt} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 1024px) 50vw, 100vw" />
                <span className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-narvya/80 to-transparent p-6 text-ivory">
                  <span className="block font-serif text-4xl">{arrivals[0].name}</span>
                </span>
              </>
            ) : null}
          </Link>
          <div className="grid grid-cols-2 gap-4">
            {arrivals.slice(1).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-24">
        <div className={container}>
          <SectionHeading eyebrow="Occasions" title="Shop by Occasion" href="/shop" link="Shop all" />
          <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
            {occasionCollections.map((occasion) => (
              <Link key={occasion.slug} href={occasion.href} className="group relative aspect-[4/5] overflow-hidden bg-narvya">
                <Image src={occasion.image} alt="" fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(min-width: 768px) 33vw, 50vw" />
                <span className="absolute inset-0 bg-narvya/35" />
                <span className="absolute inset-x-4 bottom-5 font-serif text-3xl text-ivory md:text-4xl">{occasion.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`${container} grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2`}>
        <div className="relative min-h-[420px] bg-ivory">
          <Image src={story.image} alt={story.imageAlt} fill className="object-cover" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <div>
          <p className="text-[11px] tracking-[0.28em] text-gold-deep uppercase">{story.eyebrow}</p>
          <h2 className="mt-4 font-serif text-4xl leading-tight text-narvya md:text-6xl">{story.title}</h2>
          {story.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mt-5 text-base leading-relaxed text-ink/80">{paragraph}</p>
          ))}
          <div className="mt-8">
            <Button href="/about" variant="outline">Our story</Button>
          </div>
        </div>
      </section>

      <section className="border-y border-line">
        <div className={`${container} grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4`}>
          {whyNarvya.map((item, index) => {
            const Icon = icons[index] ?? Sparkles;
            return (
              <article key={item.title} className="bg-paper px-6 py-10 md:px-8">
                <Icon className="h-5 w-5 text-gold-deep" aria-hidden="true" />
                <h2 className="mt-6 font-serif text-3xl text-narvya">{item.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{item.body}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className={`${container} py-16 md:py-24`}>
        <p className="text-[11px] tracking-[0.28em] text-gold-deep uppercase">Sample layout</p>
        <h2 className="mt-3 max-w-2xl font-serif text-4xl text-narvya md:text-5xl">Stories, once they are yours</h2>
        <p className="mt-4 max-w-2xl text-sm text-muted">
          These notes are sample content for the design. They are not verified reviews from Narvya customers.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {sampleStories.map((item) => (
            <blockquote key={item.id} className="border border-line p-6 md:p-8">
              <p className="font-serif text-2xl leading-snug">“{item.quote}”</p>
              <footer className="mt-6 text-[11px] tracking-[0.18em] text-muted uppercase">{item.attribution}</footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-24">
        <div className={container}>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-[11px] tracking-[0.28em] text-gold-deep uppercase">Gallery</p>
              <h2 className="mt-3 font-serif text-4xl text-narvya md:text-5xl">Follow the edit</h2>
            </div>
            <a href="https://www.instagram.com/" className="text-[11px] tracking-[0.18em] text-narvya uppercase">
              Instagram
            </a>
          </div>
          <p className="mt-4 max-w-xl text-sm text-muted">A preview gallery. These photographs stand in until Narvya publishes its own.</p>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3">
            {gallery.map((item) => (
              <a key={item.src} href="https://www.instagram.com/" className="relative aspect-square overflow-hidden bg-narvya">
                <Image src={item.src} alt={item.alt} fill className="object-cover" sizes="(min-width: 768px) 33vw, 50vw" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-16 md:py-24">
        <div className={`${container} text-center`}>
          <h2 className="mx-auto max-w-2xl font-serif text-4xl text-narvya md:text-6xl">Be the First to Discover Something Beautiful</h2>
          <p className="mx-auto mt-4 max-w-lg text-sm text-muted">Notes on new pieces, when the mailing list is connected.</p>
          <div className="mt-8">
            <NewsletterForm />
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHeading({ eyebrow, title, href, link }: { eyebrow: string; title: string; href: string; link: string }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <p className="text-[11px] tracking-[0.28em] text-gold-deep uppercase">{eyebrow}</p>
        <h2 className="mt-2 font-serif text-4xl text-narvya md:text-5xl">{title}</h2>
      </div>
      <Link href={href} className="text-[11px] tracking-[0.18em] text-narvya uppercase hover:text-gold-deep">
        {link}
      </Link>
    </div>
  );
}
