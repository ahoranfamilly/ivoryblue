/**
 * Modèle de données e-commerce.
 * Ces types sont indépendants de la source des données : le catalogue statique
 * actuel (src/data) peut être remplacé par un CMS ou une base de données sans
 * toucher aux composants.
 */

export type ChocolateType = "noir" | "lait" | "blanc" | "assortiment";

export type CollectionSlug = "grands-crus" | "bonbons" | "truffes" | "coffrets";

export interface Collection {
  slug: CollectionSlug;
  name: string;
  short: string;
  description: string;
  image: string; // détouré
  photo: string; // photographie d'ambiance
}

export interface Product {
  slug: string;
  name: string;
  collection: CollectionSlug;
  type: ChocolateType;
  /** Prix TTC en francs CFA (montant entier, le XOF n'a pas de sous-unité). */
  price: number;
  format: string;
  cacao?: string;
  origin?: string;
  summary: string;
  description: string;
  notes: string[];
  ingredients: string;
  allergens: string;
  conservation: string;
  pairing?: string;
  image: string; // visuel détouré principal
  gallery: string[]; // photographies complémentaires
  featured?: boolean;
}

export interface CartLine {
  slug: string;
  name: string;
  price: number;
  image: string;
  format: string;
  quantity: number;
}

export type OrderStatus = "en_attente_paiement" | "payee" | "expediee" | "annulee";

export interface OrderLine {
  slug: string;
  name: string;
  unitPrice: number;
  quantity: number;
  total: number;
}

export interface Order {
  reference: string;
  createdAt: string;
  status: OrderStatus;
  lines: OrderLine[];
  subtotal: number;
  shipping: number;
  total: number;
  customer: {
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
  };
  delivery: {
    method: "livraison" | "retrait";
    address?: string;
    postalCode?: string;
    city?: string;
  };
  note?: string;
}
