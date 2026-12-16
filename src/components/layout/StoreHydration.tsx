"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useCart } from "@/store/cart";
import { useFavorites } from "@/store/favorites";

/** Recharge le panier et les favoris enregistrés dans le navigateur, après le premier rendu. */
export function StoreHydration() {
  useEffect(() => {
    useCart.persist.rehydrate();
    useFavorites.persist.rehydrate();
  }, []);
  return null;
}

const subscribe = (cb: () => void) => {
  const a = useCart.persist.onFinishHydration(cb);
  const b = useFavorites.persist.onFinishHydration(cb);
  return () => {
    a();
    b();
  };
};

/** Vrai une fois le panier et les favoris rechargés : évite d'afficher un panier vide par erreur. */
export function useStoresHydrated() {
  return useSyncExternalStore(
    subscribe,
    () => useCart.persist.hasHydrated() && useFavorites.persist.hasHydrated(),
    () => false,
  );
}
