import Image from "next/image";
import { notFound } from "next/navigation";
import { CollectionView } from "@/components/collection/CollectionView";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { getPublishedProducts } from "@/lib/catalog";
import { getCollection } from "@/lib/collections";
import { applyFilters, createFilters } from "@/lib/filters";

export function CollectionScreen({ slug }: { slug: string }) {
  const collection = getCollection(slug);
  if (!collection) notFound();
  const products = getPublishedProducts();
  const count = applyFilters(products, createFilters(collection.initialFilters)).length;

  return (
    <>
      <section className="relative min-h-[280px] overflow-hidden bg-narvya md:min-h-[380px]">
        <Image src={collection.image} alt="" fill priority className="object-cover opacity-45" sizes="100vw" />
        <div className="absolute inset-0 bg-narvya/55" />
        <div className="relative z-10 mx-auto flex min-h-[280px] max-w-[1440px] flex-col justify-end px-5 py-10 md:min-h-[380px] md:px-8 md:py-14">
          <Breadcrumbs
            items={[
              { href: "/", label: "Home" },
              { href: "/shop", label: "Shop" },
              { label: collection.title },
            ]}
          />
          <h1 className="mt-4 max-w-3xl font-serif text-5xl text-ivory md:text-7xl">{collection.title}</h1>
          <p className="mt-4 max-w-xl text-base text-ivory/80">{collection.description}</p>
          <p className="mt-5 text-[11px] tracking-[0.22em] text-gold uppercase">
            {count} {count === 1 ? "piece" : "pieces"}
          </p>
        </div>
      </section>
      <CollectionView products={products} initial={collection.initialFilters} />
    </>
  );
}
