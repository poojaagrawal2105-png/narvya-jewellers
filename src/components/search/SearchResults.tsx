"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { useStore } from "@/context/store";
import { searchProducts } from "@/lib/catalog";
import { categoryCollections } from "@/lib/collections";
import { popularSearches } from "@/lib/site";

export function SearchResults() {
  const params = useSearchParams();
  const router = useRouter();
  const query = params.get("q") ?? "";
  const [value, setValue] = useState(query);
  const { rememberSearch } = useStore();

  useEffect(() => {
    setValue(query);
  }, [query]);
  const results = searchProducts(query);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next = value.trim();
    if (!next) return;
    rememberSearch(next);
    router.push(`/search?q=${encodeURIComponent(next)}`);
  }

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-8">
      <p className="text-[11px] tracking-[0.28em] text-gold-deep uppercase">Search</p>
      <h1 className="mt-3 font-serif text-5xl text-narvya">Find a piece</h1>
      <form onSubmit={submit} className="mt-8 flex max-w-xl gap-3">
        <label className="sr-only" htmlFor="search-page">
          Search
        </label>
        <input
          id="search-page"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="w-full border border-line px-4 py-3"
        />
        <button type="submit" className="bg-narvya px-5 text-[11px] tracking-[0.16em] text-ivory uppercase">
          Search
        </button>
      </form>
      {!query.trim() ? (
        <div className="mt-10">
          <p className="text-sm text-muted">Search by name, category, colour, or occasion.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {popularSearches.map((item) => (
              <button key={item} type="button" onClick={() => router.push(`/search?q=${encodeURIComponent(item)}`)} className="border border-line px-3 py-2 text-sm">
                {item}
              </button>
            ))}
          </div>
        </div>
      ) : results.length ? (
        <>
          <p className="mt-8 text-sm text-muted">
            {results.length} {results.length === 1 ? "piece" : "pieces"} for “{query}”
          </p>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
            {results.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      ) : (
        <div className="mt-12 border border-line px-6 py-16 text-center">
          <p className="font-serif text-4xl text-narvya">No pieces match “{query}”</p>
          <p className="mt-3 text-sm text-muted">Try a category, or browse the edit.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {categoryCollections.slice(0, 4).map((category) => (
              <a key={category.slug} href={category.href} className="border border-line px-3 py-2 text-sm">
                {category.title}
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
