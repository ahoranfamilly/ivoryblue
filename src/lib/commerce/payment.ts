import type { Order } from "./types";

/**
 * Point d'intégration du paiement en ligne.
 *
 * Aucun prestataire n'est branché : `getPaymentProvider()` renvoie `null`
 * et les commandes restent au statut « en_attente_paiement ».
 *
 * Pour activer le paiement (Stripe, Adyen, PayPlug, Mollie…), implémentez
 * `PaymentProvider` dans un fichier dédié, puis renvoyez-le ici lorsque les
 * clés sont présentes dans l'environnement. La page de commande redirigera
 * alors le client vers `redirectUrl`, et un webhook du prestataire
 * (à créer dans src/app/api/paiement/webhook/route.ts) passera la commande
 * au statut « payee ».
 */
export interface PaymentSession {
  provider: string;
  redirectUrl: string;
}

export interface PaymentProvider {
  name: string;
  createSession(order: Order, options: { successUrl: string; cancelUrl: string }): Promise<PaymentSession>;
}

export function getPaymentProvider(): PaymentProvider | null {
  return null;
}
