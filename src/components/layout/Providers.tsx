"use client";

import { useEffect } from "react";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { SearchDialog } from "@/components/layout/SearchDialog";
import { StoreProvider, useStore } from "@/context/store";

function OverlayEffects() {
  const { cartOpen, searchOpen, menuOpen, closeOverlays, openSearch } = useStore();
  const locked = cartOpen || searchOpen || menuOpen;

  useEffect(() => {
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [locked]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing = target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
      if (event.key === "Escape") closeOverlays();
      if (event.key === "/" && !typing) {
        event.preventDefault();
        openSearch();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeOverlays, openSearch]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <StoreProvider>
      <OverlayEffects />
      {children}
      <CartDrawer />
      <SearchDialog />
    </StoreProvider>
  );
}
