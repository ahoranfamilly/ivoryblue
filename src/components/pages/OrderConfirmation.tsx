"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import type { Order } from "@/lib/commerce/types";
import { formatPrice } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { LAST_ORDER_KEY } from "./CheckoutForm";

const noop = () => () => {};

export function OrderConfirmation() {
  const ref = useSearchParams().get("ref");
  const raw = useSyncExternalStore(
    noop,
    () => sessionStorage.getItem(LAST_ORDER_KEY),
    () => null,
  );
  const order: Order | null = raw ? JSON.parse(raw) : null;
  const match = order && order.reference === ref ? order : null;

  return (
    <div className="mx-auto max-w-2xl text-center">
      <Image
        src="/images/cut/bonbon-or.webp"
        alt=""
        width={474}
        height={462}
        className="drift mx-auto w-28 float-shadow"
      />
      <h1 className="t-display mt-10 text-ganache">Merci.</h1>
      {match ? (
        <>
          <p className="t-lead mt-6">
            Votre commande <span className="t-num">{match.reference}</span> est enregistrée.
          </p>
          <p className="t-body mx-auto mt-4 max-w-[46ch] text-cacao-soft">
            Elle est en attente de paiement : nous vous écrivons à {match.customer.email} pour le
            règlement, puis nous la préparons{" "}
            {match.delivery.method === "retrait" ? "pour un retrait à l'atelier." : "pour l'expédition."}
          </p>
          <dl className="mt-12 divide-y divide-cacao/10 border-y border-cacao/15 text-left t-small">
            {match.lines.map((l) => (
              <div key={l.slug} className="flex justify-between py-3">
                <dt>
                  {l.quantity} × {l.name}
                </dt>
                <dd className="t-num">{formatPrice(l.total)}</dd>
              </div>
            ))}
            <div className="flex justify-between py-3">
              <dt className="text-cacao-soft">{match.delivery.method === "retrait" ? "Retrait" : "Livraison"}</dt>
              <dd className="t-num">{match.shipping === 0 ? "Offert" : formatPrice(match.shipping)}</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="t-label">Total</dt>
              <dd className="font-display text-xl t-num">{formatPrice(match.total)}</dd>
            </div>
          </dl>
        </>
      ) : (
        <p className="t-body mt-6 text-cacao-soft">
          {ref ? `Votre commande ${ref} est enregistrée.` : "Aucune commande récente sur cet appareil."}
        </p>
      )}
      <ButtonLink href="/boutique" variant="outline" className="mt-12">
        Retourner à la boutique
      </ButtonLink>
    </div>
  );
}
