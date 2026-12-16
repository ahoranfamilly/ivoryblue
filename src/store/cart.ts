"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { CartLine, Product } from "@/lib/commerce/types";

const MAX_QTY = 20;

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  /** Dernier article ajouté, pour la confirmation visuelle. */
  lastAdded: string | null;
  add: (product: Product, quantity?: number) => void;
  setQuantity: (slug: string, quantity: number) => void;
  remove: (slug: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
}

export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      lastAdded: null,
      add: (product, quantity = 1) =>
        set((state) => {
          const existing = state.lines.find((l) => l.slug === product.slug);
          const lines = existing
            ? state.lines.map((l) =>
                l.slug === product.slug
                  ? { ...l, quantity: Math.min(MAX_QTY, l.quantity + quantity) }
                  : l,
              )
            : [
                ...state.lines,
                {
                  slug: product.slug,
                  name: product.name,
                  price: product.price,
                  image: product.image,
                  format: product.format,
                  quantity: Math.min(MAX_QTY, quantity),
                },
              ];
          return { lines, isOpen: true, lastAdded: product.slug };
        }),
      setQuantity: (slug, quantity) =>
        set((state) => ({
          lines:
            quantity <= 0
              ? state.lines.filter((l) => l.slug !== slug)
              : state.lines.map((l) =>
                  l.slug === slug ? { ...l, quantity: Math.min(MAX_QTY, quantity) } : l,
                ),
        })),
      remove: (slug) => set((state) => ({ lines: state.lines.filter((l) => l.slug !== slug) })),
      clear: () => set({ lines: [] }),
      open: () => set({ isOpen: true }),
      close: () => set({ isOpen: false, lastAdded: null }),
    }),
    {
      name: "ivoryblue-panier",
      // v1 : passage des prix en francs CFA. v2 : catalogue vidé.
      // Les paniers d'une version antérieure sont vidés.
      version: 2,
      migrate: () => ({ lines: [] }),
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ lines: state.lines }),
      skipHydration: true,
    },
  ),
);

export const cartCount = (lines: CartLine[]) => lines.reduce((n, l) => n + l.quantity, 0);
export const cartSubtotal = (lines: CartLine[]) =>
  lines.reduce((n, l) => n + l.price * l.quantity, 0);
export { MAX_QTY };
