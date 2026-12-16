"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Field, Input, inputClass } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";

const subjects = [
  { value: "commande", label: "Une commande" },
  { value: "atelier", label: "Une visite de l'atelier" },
  { value: "entreprise", label: "Un cadeau d'entreprise" },
  { value: "autre", label: "Autre chose" },
] as const;

type Status = "idle" | "sending" | "sent" | "error";

/** Après une erreur de validation, place le focus sur le premier champ à corriger. */
function focusFirstInvalid(form: HTMLFormElement) {
  window.setTimeout(() => {
    const field = form.querySelector<HTMLElement>('[aria-invalid="true"]');
    field?.focus();
    field?.scrollIntoView({ block: "center", behavior: "smooth" });
  }, 60);
}

export function ContactForm() {
  const params = useSearchParams();
  const initialSubject = subjects.some((s) => s.value === params.get("sujet"))
    ? (params.get("sujet") as (typeof subjects)[number]["value"])
    : "commande";
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json();
      if (!res.ok) {
        setErrors(body.fields ?? {});
        focusFirstInvalid(form);
        setMessage(body.error ?? "Le message n'a pas pu être envoyé.");
        setStatus("error");
        return;
      }
      setStatus("sent");
    } catch {
      setMessage("La connexion a été interrompue. Vérifiez votre réseau puis envoyez à nouveau.");
      setStatus("error");
    }
  }

  return (
    <AnimatePresence mode="wait">
      {status === "sent" ? (
        <motion.div
          key="ok"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-cacao/15 pt-10"
          role="status"
        >
          <p className="t-h2 text-ganache">Message envoyé.</p>
          <p className="t-body mt-4 text-cacao-soft">
            Nous vous répondons par e-mail sous deux jours ouvrés.
          </p>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} noValidate className="grid gap-8 sm:grid-cols-2" exit={{ opacity: 0, y: -10 }}>
          <Field label="Nom" error={errors.name}>
            {(p) => <Input {...p} name="name" autoComplete="name" required />}
          </Field>
          <Field label="E-mail" error={errors.email}>
            {(p) => <Input {...p} name="email" type="email" autoComplete="email" required />}
          </Field>
          <Field label="Sujet" className="sm:col-span-2" error={errors.subject}>
            {(p) => (
              <select {...p} name="subject" defaultValue={initialSubject} className={`${inputClass} cursor-pointer`}>
                {subjects.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field label="Message" className="sm:col-span-2" error={errors.message}>
            {(p) => <textarea {...p} name="message" rows={5} required className={`${inputClass} resize-y`} />}
          </Field>
          <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
            <Button type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
            </Button>
            {status === "error" && (
              <p role="alert" className="t-small text-[#9a3b25]">
                {message}
              </p>
            )}
          </div>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
