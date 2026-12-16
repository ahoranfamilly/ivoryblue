"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/config/site";
import { formatPrice } from "@/lib/format";
import { cartSubtotal, useCart } from "@/store/cart";
import { useStoresHydrated } from "@/components/layout/StoreHydration";
import { QuantityStepper } from "@/components/commerce/QuantityStepper";
import { FreeShippingMeter } from "@/components/commerce/CartDrawer";
import { ButtonLink } from "@/components/ui/Button";

export function CartView() {
  const hydrated = useStoresHydrated();
  const { lines, setQuantity, remove } = useCart();
  const subtotal = cartSubtotal(lines);
  const shipping = subtotal >= site.shipping.freeFrom ? 0 : site.shipping.flat;

  if (!hydrated) return <div className="min-h-[40vh]" aria-busy="true" />;

  if (lines.length === 0) {
    return (
      <div className="flex flex-col items-center py-24 text-center">
        <Image src="/images/cut/truffe-1.webp" alt="" width={445} height={441} className="w-24 float-shadow-sm" />
        <p className="t-lead mt-10">Votre panier est vide.</p>
        <ButtonLink href="/boutique" className="mt-10">
          Voir la boutique
        </ButtonLink>
      </div>
    );
  }

  return (
    <div className="grid gap-16 lg:grid-cols-12">
      <ul className="lg:col-span-8">
        <AnimatePresence initial={false}>
          {lines.map((line) => (
            <motion.li
              key={line.slug}
              layout
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-cacao/15 last:border-b"
            >
              <div className="flex gap-6 py-8">
                <Link href={`/boutique/${line.slug}`} className="grid h-32 w-28 shrink-0 place-items-center bg-cream sm:h-36 sm:w-32">
                  <Image src={line.image} alt="" width={160} height={160} className="h-20 w-20 object-contain float-shadow-sm sm:h-24 sm:w-24" />
                </Link>
                <div className="flex min-w-0 flex-1 flex-col">
                  <div className="flex flex-wrap justify-between gap-3">
                    <div>
                      <Link href={`/boutique/${line.slug}`} className="t-h3 link-draw">
                        {line.name}
                      </Link>
                      <p className="t-small mt-1 text-cacao-soft">
                        {line.format}, {formatPrice(line.price)} l&apos;unité
                      </p>
                    </div>
                    <p className="font-display text-xl t-num">{formatPrice(line.price * line.quantity)}</p>
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-5">
                    <QuantityStepper
                      size="sm"
                      value={line.quantity}
                      onChange={(q) => setQuantity(line.slug, q)}
                      label={`Quantité de ${line.name}`}
                    />
                    <button type="button" onClick={() => remove(line.slug)} className="t-small link-draw text-cacao-soft">
                      Retirer<span className="sr-only"> {line.name}</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <aside aria-label="Récapitulatif" className="lg:col-span-4">
        <div className="space-y-6 bg-cream p-8 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
          <h2 className="t-h3">Récapitulatif</h2>
          <FreeShippingMeter subtotal={subtotal} />
          <dl className="space-y-3 t-small">
            <div className="flex justify-between">
              <dt className="text-cacao-soft">Sous-total</dt>
              <dd className="t-num">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cacao-soft">Livraison à domicile</dt>
              <dd className="t-num">{shipping === 0 ? "Offerte" : formatPrice(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-cacao/15 pt-3">
              <dt className="t-label">Total estimé</dt>
              <dd className="font-display text-2xl t-num">{formatPrice(subtotal + shipping)}</dd>
            </div>
          </dl>
          <p className="t-small text-cacao-soft">Retrait gratuit à l&apos;atelier, à choisir à l&apos;étape suivante.</p>
          <ButtonLink href="/commande" className="w-full">
            Passer commande
          </ButtonLink>
        </div>
      </aside>
    </div>
  );
}
