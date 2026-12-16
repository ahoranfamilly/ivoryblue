import "server-only";
import { randomBytes } from "node:crypto";
import { site } from "@/config/site";
import { getProduct } from "@/lib/catalog";
import type { CheckoutInput } from "./validation";
import type { Order, OrderLine } from "./types";

/**
 * Persistance des commandes.
 * L'implémentation fournie garde les commandes en mémoire (perdues au
 * redémarrage) : remplacez `memoryRepository` par une implémentation
 * base de données (Prisma, Drizzle, Supabase…) sans toucher à l'API.
 */
export interface OrderRepository {
  save(order: Order): Promise<void>;
  find(reference: string): Promise<Order | undefined>;
}

const memory = new Map<string, Order>();

const memoryRepository: OrderRepository = {
  async save(order) {
    memory.set(order.reference, order);
  },
  async find(reference) {
    return memory.get(reference);
  },
};

export const orders: OrderRepository = memoryRepository;

export class UnknownProductError extends Error {}

export function shippingCost(subtotal: number, method: "livraison" | "retrait") {
  if (method === "retrait") return 0;
  return subtotal >= site.shipping.freeFrom ? 0 : site.shipping.flat;
}

function newReference() {
  const date = new Date().toISOString().slice(2, 10).replace(/-/g, "");
  return `IB-${date}-${randomBytes(3).toString("hex").toUpperCase()}`;
}

/**
 * Construit une commande à partir du panier envoyé par le navigateur.
 * Les prix sont toujours recalculés côté serveur depuis le catalogue :
 * le prix transmis par le client n'est jamais utilisé.
 */
export async function createOrder(input: CheckoutInput): Promise<Order> {
  const lines: OrderLine[] = [];
  for (const item of input.items) {
    const product = await getProduct(item.slug);
    if (!product) throw new UnknownProductError(item.slug);
    lines.push({
      slug: product.slug,
      name: product.name,
      unitPrice: product.price,
      quantity: item.quantity,
      total: product.price * item.quantity,
    });
  }
  const subtotal = lines.reduce((sum, l) => sum + l.total, 0);
  const shipping = shippingCost(subtotal, input.delivery.method);

  const order: Order = {
    reference: newReference(),
    createdAt: new Date().toISOString(),
    status: "en_attente_paiement",
    lines,
    subtotal,
    shipping,
    total: subtotal + shipping,
    customer: {
      firstName: input.customer.firstName,
      lastName: input.customer.lastName,
      email: input.customer.email,
      phone: input.customer.phone || undefined,
    },
    delivery:
      input.delivery.method === "livraison"
        ? {
            method: "livraison",
            address: input.delivery.address,
            postalCode: input.delivery.postalCode,
            city: input.delivery.city,
          }
        : { method: "retrait" },
    note: input.note || undefined,
  };

  await orders.save(order);
  return order;
}
