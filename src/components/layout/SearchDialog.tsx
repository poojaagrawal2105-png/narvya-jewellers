"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useStore } from "@/context/store";
import { searchProducts } from "@/lib/catalog";
import { categoryCollections } from "@/lib/collections";
import { formatPrice } from "@/lib/format";
import { popularSearches } from "@/lib/site";

export function SearchDialog() {
  const { searchOpen, closeSearch, recentSearches, rememberSearch } = useStore();
  const [query, setQuery] = useState("");
  const router = useRouter();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!searchOpen) setQuery("");
  }, [searchOpen]);

  const products = useMemo(() => (query.trim() ? searchProducts(query).slice(0, 6) : []), [query]);
  const categories = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) return [];
    return categoryCollections.filter((item) => item.title.toLowerCase().includes(needle)).slice(0, 4);
  }, [query]);

  function go(value: string) {
    const next = value.trim();
    if (!next) return;
    rememberSearch(next);
    closeSearch();
    router.push(`/search?q=${encodeURIComponent(next)}`);
  }

  return (
    <AnimatePresence>
      {searchOpen ? (
        <motion.div
          className="fixed inset-0 z-50 bg-narvya/45"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
        >
          <button type="button" aria-label="Close search" className="absolute inset-0" onClick={closeSearch} />
          <motion.div
            role="dialog"
            aria-label="Search the collection"
            className="relative mx-auto mt-0 max-h-[100vh] w-full overflow-y-auto bg-paper p-5 shadow-2xl sm:mt-16 sm:max-w-2xl sm:p-8"
            initial={reduce ? false : { y: -12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          >
            <form
              onSubmit={(event) => {
                event.preventDefault();
                go(query);
              }}
              className="flex items-center gap-3 border-b border-line pb-3"
            >
              <label className="sr-only" htmlFor="site-search">
                Search pieces
              </label>
              <input
                id="site-search"
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search pieces, categories, occasions"
                className="w-full bg-transparent font-serif text-2xl outline-none placeholder:text-muted"
              />
              <button type="button" aria-label="Close search" onClick={closeSearch}>
                <X className="h-5 w-5" />
              </button>
            </form>

            {query.trim() ? (
              <div className="mt-6">
                {categories.length ? (
                  <div className="mb-6">
                    <p className="text-[11px] tracking-[0.2em] text-muted uppercase">Categories</p>
                    <ul className="mt-3 space-y-2">
                      {categories.map((category) => (
                        <li key={category.slug}>
                          <Link href={category.href} onClick={closeSearch} className="font-serif text-2xl hover:text-forest">
                            {category.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {products.length ? (
                  <ul className="space-y-3">
                    {products.map((product) => (
                      <li key={product.id}>
                        <Link
                          href={`/products/${product.slug}`}
                          onClick={() => {
                            rememberSearch(query);
                            closeSearch();
                          }}
                          className="flex items-center gap-4"
                        >
                          <span className="relative h-16 w-14 bg-ivory">
                            <Image src={product.images[0].src} alt="" fill className="object-cover" sizes="56px" />
                          </span>
                          <span>
                            <span className="block font-serif text-xl">{product.name}</span>
                            <span className="text-sm text-muted">{formatPrice(product.price)}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted">No pieces match “{query.trim()}”.</p>
                )}
                <button type="submit" onClick={() => go(query)} className="mt-6 text-[11px] tracking-[0.18em] text-narvya uppercase">
                  See all results
                </button>
              </div>
            ) : (
              <div className="mt-6 grid gap-8 sm:grid-cols-2">
                <div>
                  <p className="text-[11px] tracking-[0.2em] text-muted uppercase">Popular searches</p>
                  <ul className="mt-3 space-y-2">
                    {popularSearches.map((item) => (
                      <li key={item}>
                        <button type="button" onClick={() => go(item)} className="font-serif text-2xl hover:text-forest">
                          {item}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-[11px] tracking-[0.2em] text-muted uppercase">Recently searched</p>
                  {recentSearches.length ? (
                    <ul className="mt-3 space-y-2">
                      {recentSearches.map((item) => (
                        <li key={item}>
                          <button type="button" onClick={() => go(item)} className="text-sm hover:text-forest">
                            {item}
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm text-muted">Your recent searches will appear here.</p>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
