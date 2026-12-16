"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface FavoritesState {
  slugs: string[];
  toggle: (slug: string) => void;
  has: (slug: string) => boolean;
}

export const useFavorites = create<FavoritesState>()(
  persist(
    (set, get) => ({
      slugs: [],
      toggle: (slug) =>
        set((state) => ({
          slugs: state.slugs.includes(slug)
            ? state.slugs.filter((s) => s !== slug)
            : [...state.slugs, slug],
        })),
      has: (slug) => get().slugs.includes(slug),
    }),
    {
      name: "ivoryblue-favoris",
      // v1 : catalogue vidé, les anciens favoris sont effacés.
      version: 1,
      migrate: () => ({ slugs: [] }),
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);
