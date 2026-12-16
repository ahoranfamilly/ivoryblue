import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { Product } from "@/lib/commerce/types";
import { formatPrice } from "@/lib/format";
import { FavoriteButton } from "./FavoriteButton";
import { QuickAdd } from "./QuickAdd";

interface ProductCardProps {
  product: Product;
  /** Chargement prioritaire pour les cartes visibles dès l'ouverture de la page. */
  eager?: boolean;
  sizes?: string;
}

/**
 * Carte produit : le chocolat détouré flotte au-dessus d'un socle crème.
 * Au survol, il s'élève et pivote légèrement, son ombre s'allonge,
 * et l'ajout rapide au panier apparaît.
 */
export function ProductCard({ product, eager = false, sizes }: ProductCardProps) {
  return (
    <article className="group/card relative">
      <Link
        href={`/boutique/${product.slug}`}
        className="block outline-offset-4"
        aria-label={`${product.name}, ${formatPrice(product.price)}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-cream">
          {/* Halo de lumière qui se lève au survol */}
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_42%,rgb(255_252_245/0.9),transparent_70%)] opacity-60 transition-opacity duration-700 group-hover/card:opacity-100"
          />
          {/* Ombre au sol, qui s'étire quand le chocolat s'élève */}
          <div
            aria-hidden
            className="absolute bottom-[14%] left-1/2 h-6 w-1/2 -translate-x-1/2 rounded-[50%] bg-cacao/20 blur-xl transition-all duration-700 ease-[var(--ease-silk)] group-hover/card:w-[38%] group-hover/card:opacity-60"
          />
          <ViewTransition name={`produit-${product.slug}`} share="product-morph" default="none">
            <div className="absolute inset-[16%] transition-transform duration-[900ms] ease-[var(--ease-silk)] group-hover/card:-translate-y-[5%] group-hover/card:-rotate-3 group-hover/card:scale-[1.06]">
              <Image
                src={product.image}
                alt=""
                fill
                sizes={sizes ?? "(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 80vw"}
                className="object-contain float-shadow-sm"
                loading={eager ? "eager" : "lazy"}
              />
            </div>
          </ViewTransition>
        </div>
        <div className="mt-5 flex items-start justify-between gap-4 pr-10">
          <div>
            <h3 className="font-display text-[1.35rem] leading-tight">{product.name}</h3>
            <p className="t-small mt-1 text-cacao-soft">{product.format}</p>
          </div>
          <p className="t-small t-num whitespace-nowrap pt-1">{formatPrice(product.price)}</p>
        </div>
      </Link>
      <FavoriteButton
        slug={product.slug}
        name={product.name}
        className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-ivory/70 backdrop-blur transition-colors hover:bg-ivory"
      />
      <QuickAdd product={product} />
    </article>
  );
}
