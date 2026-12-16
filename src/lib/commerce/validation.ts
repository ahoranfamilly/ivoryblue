import { z } from "zod";

export const checkoutSchema = z
  .object({
    items: z
      .array(
        z.object({
          slug: z.string().min(1).max(80),
          quantity: z.number().int().min(1).max(20),
        }),
      )
      .min(1, "Votre panier est vide.")
      .max(40),
    customer: z.object({
      firstName: z.string().trim().min(1, "Indiquez votre prénom.").max(60),
      lastName: z.string().trim().min(1, "Indiquez votre nom.").max(60),
      email: z.email("Indiquez une adresse e-mail valide, par exemple nom@domaine.fr."),
      phone: z.string().trim().max(30).optional().or(z.literal("")),
    }),
    delivery: z.object({
      method: z.enum(["livraison", "retrait"]),
      address: z.string().trim().max(160).optional().or(z.literal("")),
      postalCode: z.string().trim().max(10).optional().or(z.literal("")),
      city: z.string().trim().max(80).optional().or(z.literal("")),
    }),
    note: z.string().trim().max(500).optional().or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    if (data.delivery.method !== "livraison") return;
    if (!data.delivery.address)
      ctx.addIssue({ code: "custom", path: ["delivery", "address"], message: "Indiquez l'adresse de livraison." });
    if (!data.delivery.postalCode || !/^\d{5}$/.test(data.delivery.postalCode))
      ctx.addIssue({ code: "custom", path: ["delivery", "postalCode"], message: "Le code postal compte 5 chiffres." });
    if (!data.delivery.city)
      ctx.addIssue({ code: "custom", path: ["delivery", "city"], message: "Indiquez la ville." });
  });

export type CheckoutInput = z.infer<typeof checkoutSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Indiquez votre nom.").max(80),
  email: z.email("Indiquez une adresse e-mail valide, par exemple nom@domaine.fr."),
  subject: z.enum(["commande", "atelier", "entreprise", "autre"]),
  message: z
    .string()
    .trim()
    .min(10, "Votre message doit compter au moins 10 caractères.")
    .max(2000),
});

export type ContactInput = z.infer<typeof contactSchema>;

/** Transforme les erreurs zod en dictionnaire { "customer.email": "message" }. */
export function fieldErrors(error: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join(".");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
