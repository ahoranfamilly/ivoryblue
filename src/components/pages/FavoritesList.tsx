"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { products } from "@/data/products";
import { useFavorites } from "@/store/favorites";
import { useCart } from "@/store/cart";
import { useStoresHydrated } from "@/components/layout/StoreHydration";
import { ProductCard } from "@/components/commerce/ProductCard";
import { Button, ButtonLink } from "@/components/ui/Button";

export function FavoritesList() {
  const hydrated = useStoresHydrated();
  const slugs = useFavorites((s) => s.slugs);
  const add = useCart((s) => s.add);
  const items = products.filter((p) => slugs.includes(p.slug));

  if (!hydrated) return <div className="min-h-[40vh]" aria-busy="true" />;

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center py-24 text-center">
        <Image src="/images/cut/coeurs-praline.webp" alt="" width={1000} height={1323} className="w-28 float-shadow-sm" />
        <p className="t-lead mt-10">Aucun chocolat dans vos favoris pour l&apos;instant.</p>
        <p className="t-small mt-3 max-w-sm text-cacao-soft">
          Touchez le cœur d&apos;un produit pour le garder ici et le retrouver plus tard.
        </p>
        <ButtonLink href="/boutique" className="mt-10">
          Parcourir la boutique
        </ButtonLink>
      </div>
    );
  }

  return (
    <>
      <div className="mb-12 flex flex-wrap items-center justify-between gap-6">
        <p className="t-small text-cacao-soft">
          {items.length} chocolat{items.length > 1 ? "s" : ""} gardé{items.length > 1 ? "s" : ""}
        </p>
        <Button variant="outline" onClick={() => items.forEach((p) => add(p))}>
          Tout ajouter au panier
        </Button>
      </div>
      <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence initial={false}>
          {items.map((p) => (
            <motion.li
              key={p.slug}
              layout
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProductCard product={p} />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
