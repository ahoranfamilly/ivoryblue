"use client";

import { useEffect, useState } from "react";
import type { Product } from "@/lib/commerce/types";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/store/cart";
import { Button } from "@/components/ui/Button";
import { QuantityStepper } from "./QuantityStepper";
import { FavoriteButton } from "./FavoriteButton";

export function AddToCart({ product }: { product: Product }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const add = useCart((s) => s.add);

  useEffect(() => {
    if (!added) return;
    const id = window.setTimeout(() => setAdded(false), 2400);
    return () => window.clearTimeout(id);
  }, [added]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-stretch gap-3">
        <QuantityStepper value={quantity} onChange={setQuantity} label={`Quantité de ${product.name}`} />
        <Button
          className="min-w-[14rem] flex-1"
          onClick={() => {
            add(product, quantity);
            setAdded(true);
          }}
        >
          {added ? "Ajouté au panier" : `Ajouter au panier, ${formatPrice(product.price * quantity)}`}
        </Button>
      </div>
      <p className="sr-only" aria-live="polite">
        {added ? `${quantity} ${product.name} ajouté au panier.` : ""}
      </p>
      <FavoriteButton slug={product.slug} name={product.name} withLabel className="transition-opacity hover:opacity-70" />
    </div>
  );
}
