import { NextResponse } from "next/server";
import { checkoutSchema, fieldErrors } from "@/lib/commerce/validation";
import { createOrder, UnknownProductError } from "@/lib/commerce/orders";
import { getPaymentProvider } from "@/lib/commerce/payment";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Requête illisible." }, { status: 400 });
  }

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Certains champs sont à corriger.", fields: fieldErrors(parsed.error) },
      { status: 422 },
    );
  }

  try {
    const order = await createOrder(parsed.data);
    const provider = getPaymentProvider();

    if (provider) {
      const origin = new URL(request.url).origin;
      const session = await provider.createSession(order, {
        successUrl: `${origin}/commande/confirmation?ref=${order.reference}`,
        cancelUrl: `${origin}/commande`,
      });
      return NextResponse.json({ order, payment: session }, { status: 201 });
    }

    return NextResponse.json({ order, payment: null }, { status: 201 });
  } catch (error) {
    if (error instanceof UnknownProductError) {
      return NextResponse.json(
        { error: "Un article de votre panier n'est plus disponible. Retirez-le puis validez à nouveau." },
        { status: 409 },
      );
    }
    throw error;
  }
}
