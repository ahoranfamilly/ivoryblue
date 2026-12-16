import { NextResponse } from "next/server";
import { contactSchema, fieldErrors } from "@/lib/commerce/validation";

/**
 * Réception des messages du formulaire de contact.
 * Le message est validé puis journalisé côté serveur. Pour qu'il arrive
 * dans une boîte e-mail, branchez ici un service d'envoi (Resend, Brevo,
 * Postmark…) ou un outil de support.
 */
export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête illisible." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Certains champs sont à corriger.", fields: fieldErrors(parsed.error) },
      { status: 422 },
    );
  }

  console.info("[contact]", parsed.data.subject, parsed.data.email);
  return NextResponse.json({ ok: true }, { status: 202 });
}
