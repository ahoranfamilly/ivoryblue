"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/config/site";
import { formatPrice } from "@/lib/format";
import { useDialog } from "@/lib/useDialog";
import { cartCount, cartSubtotal, useCart } from "@/store/cart";
import { ButtonLink } from "@/components/ui/Button";
import { IconClose } from "@/components/ui/Icons";
import { QuantityStepper } from "./QuantityStepper";

const ease = [0.22, 1, 0.36, 1] as const;

export function FreeShippingMeter({ subtotal }: { subtotal: number }) {
  const remaining = Math.max(0, site.shipping.freeFrom - subtotal);
  const progress = Math.min(1, subtotal / site.shipping.freeFrom);
  return (
    <div>
      <p className="t-small text-cacao-soft">
        {remaining > 0
          ? `Plus que ${formatPrice(remaining)} pour la livraison offerte.`
          : "La livraison vous est offerte."}
      </p>
      <div className="mt-2.5 h-px w-full bg-cacao/15">
        <motion.div
          className="h-px origin-left bg-gold"
          initial={false}
          animate={{ scaleX: progress }}
          transition={{ duration: 0.9, ease }}
        />
      </div>
    </div>
  );
}

export function CartDrawer() {
  const { lines, isOpen, close, setQuantity, remove, lastAdded } = useCart();
  const ref = useDialog<HTMLDivElement>(isOpen, close);
  const subtotal = cartSubtotal(lines);
  const count = cartCount(lines);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-ganache/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={close}
            aria-hidden
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-labelledby="panier-titre"
            className="absolute inset-y-0 right-0 flex w-full max-w-[30rem] flex-col bg-ivory shadow-[0_0_80px_rgb(21_13_9/0.25)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="flex items-center justify-between border-b border-cacao/10 px-7 py-6">
              <h2 id="panier-titre" className="t-h3">
                Votre panier{" "}
                <span className="t-small t-num align-middle text-cacao-soft">({count})</span>
              </h2>
              <button
                type="button"
                onClick={close}
                className="-mr-2 grid h-11 w-11 place-items-center transition-transform duration-500 hover:rotate-90"
              >
                <IconClose />
                <span className="sr-only">Fermer le panier</span>
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-6 px-10 text-center">
                <Image
                  src="/images/cut/tablette-lait.webp"
                  alt=""
                  width={1400}
                  height={1661}
                  className="w-24 float-shadow-sm"
                />
                <p className="t-lead">Votre panier est vide.</p>
                <p className="t-small text-cacao-soft">
                  Parcourez la boutique pour composer votre sélection.
                </p>
                <ButtonLink href="/boutique" onClick={close}>
                  Voir la boutique
                </ButtonLink>
              </div>
            ) : (
              <>
                <ul className="flex-1 divide-y divide-cacao/10 overflow-y-auto overscroll-contain px-7" data-lenis-prevent>
                  <AnimatePresence initial={false}>
                    {lines.map((line, i) => (
                      <motion.li
                        key={line.slug}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 40, height: 0, paddingTop: 0, paddingBottom: 0 }}
                        transition={{ duration: 0.6, ease, delay: isOpen ? 0.25 + i * 0.05 : 0 }}
                        className="flex gap-5 py-6"
                      >
                        <Link
                          href={`/boutique/${line.slug}`}
                          onClick={close}
                          className={`relative grid h-24 w-20 shrink-0 place-items-center bg-cream ${
                            lastAdded === line.slug ? "ring-1 ring-gold" : ""
                          }`}
                        >
                          <Image
                            src={line.image}
                            alt=""
                            width={120}
                            height={120}
                            className="h-16 w-16 object-contain float-shadow-sm"
                          />
                        </Link>
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex justify-between gap-3">
                            <Link href={`/boutique/${line.slug}`} onClick={close} className="font-display text-lg leading-snug">
                              {line.name}
                            </Link>
                            <p className="t-small t-num whitespace-nowrap">
                              {formatPrice(line.price * line.quantity)}
                            </p>
                          </div>
                          <p className="t-small text-cacao-soft">{line.format}</p>
                          <div className="mt-auto flex items-center justify-between pt-3">
                            <QuantityStepper
                              size="sm"
                              value={line.quantity}
                              onChange={(q) => setQuantity(line.slug, q)}
                              label={`Quantité de ${line.name}`}
                            />
                            <button
                              type="button"
                              onClick={() => remove(line.slug)}
                              className="t-small link-draw text-cacao-soft"
                            >
                              Retirer<span className="sr-only"> {line.name}</span>
                            </button>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <div className="space-y-5 border-t border-cacao/10 bg-cream/60 px-7 py-6">
                  <FreeShippingMeter subtotal={subtotal} />
                  <div className="flex items-baseline justify-between">
                    <span className="t-label">Sous-total</span>
                    <span className="font-display text-2xl t-num">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="grid gap-3">
                    <ButtonLink href="/commande" onClick={close} className="w-full">
                      Passer commande
                    </ButtonLink>
                    <ButtonLink href="/panier" onClick={close} variant="outline" className="w-full">
                      Voir le panier
                    </ButtonLink>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
