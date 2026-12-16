"use client";

import { create } from "zustand";

interface UIState {
  searchOpen: boolean;
  menuOpen: boolean;
  /** L'introduction de l'accueil est à l'écran : le défilement est bloqué. */
  introOpen: boolean;
  setSearch: (open: boolean) => void;
  setMenu: (open: boolean) => void;
  setIntro: (open: boolean) => void;
}

export const useUI = create<UIState>()((set) => ({
  searchOpen: false,
  menuOpen: false,
  introOpen: false,
  setSearch: (searchOpen) => set({ searchOpen, menuOpen: false }),
  setMenu: (menuOpen) => set({ menuOpen }),
  setIntro: (introOpen) => set({ introOpen }),
}));
