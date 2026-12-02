"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProductById } from "@/lib/catalog";
import { lineKey, resolveCart, type CartSummary } from "@/lib/pricing";
import { coupons } from "@/lib/site";
import { formatPrice } from "@/lib/format";
import type { CartLine } from "@/lib/types";

const STORAGE_KEY = "narvya-store-v1";

type Stored = {
  cart?: CartLine[];
  wishlist?: string[];
  recentSearches?: string[];
  recentlyViewed?: string[];
  couponCode?: string | null;
};

type StoreValue = {
  ready: boolean;
  cart: CartLine[];
  wishlist: string[];
  recentSearches: string[];
  recentlyViewed: string[];
  couponCode: string | null;
  cartOpen: boolean;
  searchOpen: boolean;
  menuOpen: boolean;
  summary: CartSummary;
  addToCart: (productId: string, variantId?: string, quantity?: number) => { ok: boolean; message: string };
  removeFromCart: (productId: string, variantId?: string) => void;
  setQuantity: (productId: string, variantId: string | undefined, quantity: number) => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  toggleWishlist: (productId: string) => void;
  removeFromWishlist: (productId: string) => void;
  moveWishlistToCart: (productId: string) => { ok: boolean; message: string };
  isWishlisted: (productId: string) => boolean;
  viewProduct: (productId: string) => void;
  rememberSearch: (query: string) => void;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openMenu: () => void;
  closeMenu: () => void;
  closeOverlays: () => void;
};

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw) as Stored;
        if (Array.isArray(data.cart)) setCart(data.cart);
        if (Array.isArray(data.wishlist)) setWishlist(data.wishlist);
        if (Array.isArray(data.recentSearches)) setRecentSearches(data.recentSearches);
        if (Array.isArray(data.recentlyViewed)) setRecentlyViewed(data.recentlyViewed);
        if (typeof data.couponCode === "string") setCouponCode(data.couponCode);
      }
    } catch {
      /* Ignore unreadable browser data. */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const payload: Stored = { cart, wishlist, recentSearches, recentlyViewed, couponCode };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  }, [ready, cart, wishlist, recentSearches, recentlyViewed, couponCode]);

  useEffect(() => {
    function onStorage(event: StorageEvent) {
      if (event.key !== STORAGE_KEY || !event.newValue) return;
      try {
        const data = JSON.parse(event.newValue) as Stored;
        if (Array.isArray(data.cart)) setCart(data.cart);
        if (Array.isArray(data.wishlist)) setWishlist(data.wishlist);
      } catch {
        /* Ignore. */
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const closeOverlays = useCallback(() => {
    setCartOpen(false);
    setSearchOpen(false);
    setMenuOpen(false);
  }, []);

  const openCart = useCallback(() => {
    setSearchOpen(false);
    setMenuOpen(false);
    setCartOpen(true);
  }, []);
  const closeCart = useCallback(() => setCartOpen(false), []);
  const openSearch = useCallback(() => {
    setCartOpen(false);
    setMenuOpen(false);
    setSearchOpen(true);
  }, []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);
  const openMenu = useCallback(() => {
    setCartOpen(false);
    setSearchOpen(false);
    setMenuOpen(true);
  }, []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const addToCart = useCallback((productId: string, variantId?: string, quantity = 1) => {
    const product = getProductById(productId);
    if (!product || product.stock < 1) return { ok: false, message: "This piece is sold out." };

    let resolvedVariant = variantId;
    if (product.variants.length) {
      const chosen = product.variants.find((variant) => variant.id === variantId && variant.available);
      const fallback = product.variants.find((variant) => variant.available);
      if (!chosen) {
        if (!fallback) return { ok: false, message: "This piece is sold out." };
        resolvedVariant = fallback.id;
      }
    } else {
      resolvedVariant = undefined;
    }

    setCart((current) => {
      const existing = current.find((line) => line.productId === productId && line.variantId === resolvedVariant);
      const nextQuantity = Math.min(product.stock, (existing?.quantity ?? 0) + quantity);
      if (existing) {
        return current.map((line) =>
          line.productId === productId && line.variantId === resolvedVariant ? { ...line, quantity: nextQuantity } : line,
        );
      }
      return [...current, { productId, variantId: resolvedVariant, quantity: nextQuantity }];
    });
    setSearchOpen(false);
    setMenuOpen(false);
    setCartOpen(true);
    return { ok: true, message: "Added to your bag." };
  }, []);

  const removeFromCart = useCallback((productId: string, variantId?: string) => {
    setCart((current) => current.filter((line) => !(line.productId === productId && line.variantId === variantId)));
  }, []);

  const setQuantity = useCallback((productId: string, variantId: string | undefined, quantity: number) => {
    const product = getProductById(productId);
    if (!product) return;
    const next = Math.max(1, Math.min(product.stock, quantity));
    setCart((current) =>
      current.map((line) =>
        line.productId === productId && line.variantId === variantId ? { ...line, quantity: next } : line,
      ),
    );
  }, []);

  const applyCoupon = useCallback(
    (code: string) => {
      const found = coupons.find((coupon) => coupon.code.toLowerCase() === code.trim().toLowerCase());
      if (!found) return { ok: false, message: "This code is not recognised." };
      setCouponCode(found.code);
      const subtotal = resolveCart(cart, null).subtotal;
      if (subtotal < found.minSubtotal) {
        return {
          ok: false,
          message: `Add ${formatPrice(found.minSubtotal - subtotal)} more to use ${found.code}.`,
        };
      }
      return { ok: true, message: found.description };
    },
    [cart],
  );

  const removeCoupon = useCallback(() => setCouponCode(null), []);

  const toggleWishlist = useCallback((productId: string) => {
    setWishlist((current) =>
      current.includes(productId) ? current.filter((id) => id !== productId) : [...current, productId],
    );
  }, []);

  const removeFromWishlist = useCallback((productId: string) => {
    setWishlist((current) => current.filter((id) => id !== productId));
  }, []);

  const moveWishlistToCart = useCallback(
    (productId: string) => {
      const result = addToCart(productId);
      if (result.ok) setWishlist((current) => current.filter((id) => id !== productId));
      return result;
    },
    [addToCart],
  );

  const isWishlisted = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const viewProduct = useCallback((productId: string) => {
    setRecentlyViewed((current) => [productId, ...current.filter((id) => id !== productId)].slice(0, 8));
  }, []);

  const rememberSearch = useCallback((query: string) => {
    const value = query.trim();
    if (!value) return;
    setRecentSearches((current) => [value, ...current.filter((item) => item.toLowerCase() !== value.toLowerCase())].slice(0, 6));
  }, []);

  const summary = useMemo(() => resolveCart(cart, couponCode), [cart, couponCode]);

  const value = useMemo<StoreValue>(
    () => ({
      ready,
      cart,
      wishlist,
      recentSearches,
      recentlyViewed,
      couponCode,
      cartOpen,
      searchOpen,
      menuOpen,
      summary,
      addToCart,
      removeFromCart,
      setQuantity,
      applyCoupon,
      removeCoupon,
      toggleWishlist,
      removeFromWishlist,
      moveWishlistToCart,
      isWishlisted,
      viewProduct,
      rememberSearch,
      openCart,
      closeCart,
      openSearch,
      closeSearch,
      openMenu,
      closeMenu,
      closeOverlays,
    }),
    [
      ready,
      cart,
      wishlist,
      recentSearches,
      recentlyViewed,
      couponCode,
      cartOpen,
      searchOpen,
      menuOpen,
      summary,
      addToCart,
      removeFromCart,
      setQuantity,
      applyCoupon,
      removeCoupon,
      toggleWishlist,
      removeFromWishlist,
      moveWishlistToCart,
      isWishlisted,
      viewProduct,
      rememberSearch,
      openCart,
      closeCart,
      openSearch,
      closeSearch,
      openMenu,
      closeMenu,
      closeOverlays,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used within StoreProvider");
  return value;
}

export { lineKey };
