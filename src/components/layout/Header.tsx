"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { useStore } from "@/context/store";
import { categoryCollections, occasionCollections } from "@/lib/collections";
import { cn } from "@/lib/format";
import { brand } from "@/lib/site";

const links = [
  { label: "Home", href: "/" },
  { label: "New Arrivals", href: "/new-arrivals" },
  { label: "Best Sellers", href: "/best-sellers" },
  { label: "Jewellery", href: "/shop", mega: "jewellery" as const },
  { label: "Collections", href: "/shop", mega: "collections" as const },
  { label: "Gifts", href: "/gifts" },
  { label: "About Us", href: "/about" },
];

function isActive(pathname: string, href: string, label: string) {
  if (label === "Jewellery") return pathname.startsWith("/collections") || pathname.startsWith("/products") || pathname === "/shop";
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const { ready, summary, wishlist, openCart, openSearch, menuOpen, openMenu, closeMenu } = useStore();
  const [mega, setMega] = useState<"jewellery" | "collections" | null>(null);
  const [openSection, setOpenSection] = useState<"jewellery" | "collections" | null>(null);
  const count = ready ? summary.lines.reduce((sum, line) => sum + line.quantity, 0) : 0;
  const saved = ready ? wishlist.length : 0;

  useEffect(() => {
    setMega(null);
    closeMenu();
  }, [pathname, closeMenu]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-md" onMouseLeave={() => setMega(null)}>
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-2 px-3 md:h-20 md:gap-4 md:px-8">
        <button type="button" className="-ml-1 p-2 lg:hidden" aria-label="Open menu" onClick={openMenu}>
          <Menu className="h-5 w-5" />
        </button>
        <Link href="/" className="flex min-w-0 items-center gap-2.5 md:gap-3" aria-label="Narvya Jewellers, home">
          <Image
            src={brand.logo}
            alt=""
            width={72}
            height={72}
            priority
            className="h-11 w-11 shrink-0 object-cover ring-1 ring-gold/70 md:h-16 md:w-16"
          />
          <span className="hidden leading-none sm:block">
            <span className="block font-serif text-xl tracking-[0.14em] text-narvya md:text-2xl md:tracking-[0.16em]">NARVYA</span>
            <span className="mt-1 hidden text-[10px] tracking-[0.32em] text-gold-deep md:block">JEWELLERS</span>
          </span>
        </Link>

        <nav className="ml-6 hidden flex-1 items-center justify-center gap-6 lg:flex" aria-label="Primary">
          {links.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => setMega(link.mega ?? null)}
              onFocus={() => setMega(link.mega ?? null)}
            >
              <Link
                href={link.href}
                className={cn(
                  "text-[11px] tracking-[0.18em] uppercase transition-colors hover:text-gold-deep",
                  isActive(pathname, link.href, link.label) ? "text-narvya" : "text-ink/80",
                )}
                aria-expanded={link.mega ? mega === link.mega : undefined}
              >
                {link.label}
              </Link>
            </div>
          ))}
        </nav>

        <div className="ml-auto flex shrink-0 items-center">
          <button type="button" aria-label="Search" onClick={openSearch} className="p-2 hover:text-gold-deep">
            <Search className="h-5 w-5" />
          </button>
          <Link href="/account" aria-label="Account" className="hidden p-2 hover:text-gold-deep sm:block">
            <User className="h-5 w-5" />
          </Link>
          <Link href="/wishlist" aria-label={`Wishlist, ${saved} ${saved === 1 ? "item" : "items"}`} className="relative p-2 hover:text-gold-deep">
            <Heart className="h-5 w-5" />
            {saved > 0 ? <Count value={saved} /> : null}
          </Link>
          <button type="button" aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`} onClick={openCart} className="relative p-2 hover:text-gold-deep">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 ? <Count value={count} /> : null}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mega ? (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: 6 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full hidden border-t border-line bg-paper shadow-xl lg:block"
          >
            <div className="mx-auto grid max-w-[1440px] gap-10 px-8 py-10 md:grid-cols-[1.4fr_0.8fr]">
              <div>
                <p className="text-[11px] tracking-[0.28em] text-gold-deep uppercase">
                  {mega === "jewellery" ? "Shop by category" : "Shop by occasion"}
                </p>
                <div className="mt-6 grid gap-x-10 sm:grid-cols-2">
                  {(mega === "jewellery" ? categoryCollections : occasionCollections).map((item, index) => (
                    <Link key={item.slug} href={item.href} className="group flex items-baseline gap-4 border-b border-line py-3">
                      <span className="text-[11px] text-gold-deep">{String(index + 1).padStart(2, "0")}</span>
                      <span className="font-serif text-2xl text-narvya group-hover:text-forest">{item.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
              <Link href={mega === "jewellery" ? "/new-arrivals" : "/collections/wedding"} className="relative hidden min-h-64 overflow-hidden bg-narvya md:block">
                <Image
                  src={mega === "jewellery" ? "/images/bridal-3.jpg" : "/images/bangles-1.jpg"}
                  alt=""
                  fill
                  className="object-cover opacity-80"
                  sizes="30vw"
                />
                <span className="absolute bottom-5 left-5 text-[11px] tracking-[0.22em] text-ivory uppercase">
                  {mega === "jewellery" ? "Explore new arrivals" : "Wedding collection"}
                </span>
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="fixed inset-0 z-50 bg-paper lg:hidden"
            initial={reduce ? false : { x: "100%" }}
            animate={{ x: 0 }}
            exit={reduce ? undefined : { x: "100%" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-4">
              <p className="font-serif text-2xl tracking-[0.14em] text-narvya">NARVYA</p>
              <button type="button" aria-label="Close menu" onClick={closeMenu} className="p-2">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex max-h-[calc(100vh-72px)] flex-col overflow-y-auto px-6 py-6" aria-label="Mobile">
              {links.map((link) =>
                link.mega ? (
                  <div key={link.label} className="border-b border-line">
                    <button
                      type="button"
                      className="flex w-full items-center justify-between py-4 font-serif text-3xl text-narvya"
                      aria-expanded={openSection === link.mega}
                      onClick={() => setOpenSection((current) => (current === link.mega ? null : link.mega!))}
                    >
                      {link.label}
                      <span className="text-base tracking-normal text-gold-deep">{openSection === link.mega ? "–" : "+"}</span>
                    </button>
                    {openSection === link.mega ? (
                      <div className="flex flex-col gap-3 pb-4">
                        <Link href={link.href} className="text-sm tracking-[0.14em] text-muted uppercase" onClick={closeMenu}>
                          View all
                        </Link>
                        {(link.mega === "jewellery" ? categoryCollections : occasionCollections).map((item) => (
                          <Link key={item.slug} href={item.href} className="font-serif text-xl text-ink" onClick={closeMenu}>
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <Link key={link.label} href={link.href} className="border-b border-line py-4 font-serif text-3xl text-narvya" onClick={closeMenu}>
                    {link.label}
                  </Link>
                ),
              )}
              <Link href="/account" className="border-b border-line py-4 font-serif text-3xl text-narvya sm:hidden" onClick={closeMenu}>
                Account
              </Link>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function Count({ value }: { value: number }) {
  return (
    <span className="absolute top-0 right-0 flex h-4 min-w-4 items-center justify-center bg-narvya px-1 text-[9px] text-gold">
      {value}
    </span>
  );
}
