"use client";

import Image from "next/image";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { site } from "@/config/site";
import type { Order } from "@/lib/commerce/types";
import { formatPrice } from "@/lib/format";
import { cartSubtotal, useCart } from "@/store/cart";
import { useStoresHydrated } from "@/components/layout/StoreHydration";
import { Field, Input, inputClass } from "@/components/ui/Field";
import { Button, ButtonLink } from "@/components/ui/Button";


export const LAST_ORDER_KEY = "ivoryblue-derniere-commande";

/** Après une erreur de validation, place le focus sur le premier champ à corriger. */
function focusFirstInvalid(form: HTMLFormElement) {
  window.setTimeout(() => {
    const field = form.querySelector<HTMLElement>('[aria-invalid="true"]');
    field?.focus();
    field?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, 60);
}

export function CheckoutForm() {
  const router = useRouter();
  const hydrated = useStoresHydrated();
  const { lines, clear } = useCart();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [sending, setSending] = useState(false);

  const subtotal = cartSubtotal(lines);
  const shipping = subtotal >= site.shipping.freeFrom ? 0 : site.shipping.flat;

  if (!hydrated) return <div className="min-h-[40vh]" aria-busy="true" />;

  if (lines.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="t-lead">Votre panier est vide : il n&apos;y a rien à commander pour l&apos;instant.</p>
        <ButtonLink href="/boutique" className="mt-10">
          Voir la boutique
        </ButtonLink>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "");
    const payload = {
      items: lines.map((l) => ({ slug: l.slug, quantity: l.quantity })),
      customer: {
        firstName: get("firstName"),
        lastName: get("lastName"),
        email: get("email"),
        phone: get("phone"),
      },
      delivery: {
        method: "livraison",
        address: get("address"),
        commune: get("commune"),
        city: get("city"),
      },
      note: get("note"),
    };

    setSending(true);
    setErrors({});
    setFormError("");
    try {
      const res = await fetch("/api/commandes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json();
      if (!res.ok) {
        setErrors(body.fields ?? {});
        focusFirstInvalid(form);
        setFormError(body.error ?? "La commande n'a pas pu être enregistrée.");
        setSending(false);
        return;
      }
      const order = body.order as Order;
      sessionStorage.setItem(LAST_ORDER_KEY, JSON.stringify(order));
      // Un prestataire de paiement, une fois branché, renvoie l'adresse de sa page de paiement.
      if (body.payment?.redirectUrl) {
        window.location.assign(body.payment.redirectUrl);
        return;
      }
      clear();
      router.push(`/commande/confirmation?ref=${encodeURIComponent(order.reference)}`);
    } catch {
      setFormError("La connexion a été interrompue. Vérifiez votre réseau puis validez à nouveau.");
      setSending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-16 lg:grid-cols-12">
      <div className="space-y-16 lg:col-span-7">
        <fieldset>
          <legend className="t-h2 text-ganache">Vos coordonnées</legend>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <Field label="Prénom" error={errors["customer.firstName"]}>
              {(p) => <Input {...p} name="firstName" autoComplete="given-name" required />}
            </Field>
            <Field label="Nom" error={errors["customer.lastName"]}>
              {(p) => <Input {...p} name="lastName" autoComplete="family-name" required />}
            </Field>
            <Field label="E-mail" error={errors["customer.email"]} hint="Pour la confirmation et le suivi de la commande.">
              {(p) => <Input {...p} name="email" type="email" autoComplete="email" required />}
            </Field>
            <Field label="Téléphone (facultatif)" error={errors["customer.phone"]}>
              {(p) => <Input {...p} name="phone" type="tel" autoComplete="tel" />}
            </Field>
          </div>
        </fieldset>

        <fieldset>
          <legend className="t-h2 text-ganache">Réception</legend>
          <p className="t-small mt-4 text-cacao-soft">
            Livraison à domicile à Abidjan,{" "}
            {subtotal >= site.shipping.freeFrom
              ? "offerte pour cette commande."
              : `${formatPrice(site.shipping.flat)}, offerte dès ${formatPrice(site.shipping.freeFrom)} d'achat.`}
          </p>
          <div className="mt-8 grid gap-8 sm:grid-cols-6">
            <Field label="Adresse" className="sm:col-span-6" error={errors["delivery.address"]}>
              {(p) => <Input {...p} name="address" autoComplete="street-address" />}
            </Field>
            <Field label="Commune" className="sm:col-span-3" error={errors["delivery.commune"]}>
              {(p) => <Input {...p} name="commune" autoComplete="address-level3" placeholder="Cocody, Marcory…" />}
            </Field>
            <Field label="Ville" className="sm:col-span-3" error={errors["delivery.city"]}>
              {(p) => <Input {...p} name="city" autoComplete="address-level2" />}
            </Field>
          </div>

          <Field label="Un mot pour nous (facultatif)" className="mt-8" hint="Message à joindre à un cadeau, contrainte de livraison…">
            {(p) => <textarea {...p} name="note" rows={3} maxLength={500} className={`${inputClass} resize-y`} />}
          </Field>
        </fieldset>
      </div>

      <aside aria-label="Votre commande" className="lg:col-span-5">
        <div className="bg-cream p-8 lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
          <h2 className="t-h3">Votre commande</h2>
          <ul className="mt-6 divide-y divide-cacao/10">
            {lines.map((l) => (
              <li key={l.slug} className="flex items-center gap-4 py-4">
                <span className="relative grid h-14 w-14 shrink-0 place-items-center bg-ivory">
                  <Image src={l.image} alt="" width={80} height={80} className="h-10 w-10 object-contain" />
                  <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-cacao px-1 text-[0.65rem] text-ivory t-num">
                    {l.quantity}
                  </span>
                </span>
                <span className="t-small flex-1">{l.name}</span>
                <span className="t-small t-num">{formatPrice(l.price * l.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-3 border-t border-cacao/15 pt-5 t-small">
            <div className="flex justify-between">
              <dt className="text-cacao-soft">Sous-total</dt>
              <dd className="t-num">{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cacao-soft">Livraison</dt>
              <dd className="t-num">{shipping === 0 ? "Offert" : formatPrice(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-cacao/15 pt-3">
              <dt className="t-label">Total</dt>
              <dd className="font-display text-2xl t-num">{formatPrice(subtotal + shipping)}</dd>
            </div>
          </dl>

          <div className="mt-6 border-l-2 border-gold py-1 pl-4">
            <p className="t-small text-cacao">
              Le paiement en ligne n&apos;est pas encore ouvert. Votre commande est enregistrée, puis
              nous vous contactons par e-mail pour le règlement avant l&apos;expédition.
            </p>
          </div>

          <Button type="submit" disabled={sending} className="mt-8 w-full">
            {sending ? "Enregistrement…" : "Valider la commande"}
          </Button>
          {formError && (
            <p role="alert" className="t-small mt-4 text-[#9a3b25]">
              {formError}
            </p>
          )}
        </div>
      </aside>
    </form>
  );
}
