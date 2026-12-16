"use client";

import type { Product } from "@/lib/commerce/types";
import { useCart } from "@/store/cart";
import { IconPlus } from "@/components/ui/Icons";

/** Ajout rapide au panier depuis une carte : visible au survol, toujours accessible au clavier et au toucher. */
export function QuickAdd({ product }: { product: Product }) {
  const add = useCart((s) => s.add);
  return (
    <button
      type="button"
      onClick={() => add(product)}
      className="absolute bottom-1 right-0 grid h-9 w-9 place-items-center border border-cacao/25 transition-all duration-500 ease-[var(--ease-silk)] hover:bg-cacao hover:text-ivory lg:translate-y-1 lg:opacity-0 lg:group-hover/card:translate-y-0 lg:group-hover/card:opacity-100 lg:focus-visible:opacity-100"
    >
      <IconPlus width={16} height={16} />
      <span className="sr-only">Ajouter {product.name} au panier</span>
    </button>
  );
}
