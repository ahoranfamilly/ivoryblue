import { collections } from "@/data/collections";
import { products } from "@/data/products";
import type { CollectionSlug, Product } from "@/lib/commerce/types";

/**
 * Couche d'accès au catalogue.
 * Les fonctions sont asynchrones pour pouvoir brancher plus tard un CMS,
 * une base de données ou l'API d'une plateforme e-commerce sans modifier les pages.
 */

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return products.find((p) => p.slug === slug);
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return products.filter((p) => p.featured);
}

export async function getCollections() {
  return collections;
}

export async function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

export async function getProductsByCollection(slug: CollectionSlug) {
  return products.filter((p) => p.collection === slug);
}

export async function getRelatedProducts(product: Product, limit = 4) {
  const same = products.filter(
    (p) => p.collection === product.collection && p.slug !== product.slug,
  );
  const others = products.filter(
    (p) => p.collection !== product.collection && p.slug !== product.slug,
  );
  return [...same, ...others].slice(0, limit);
}

export function collectionName(slug: CollectionSlug) {
  return collections.find((c) => c.slug === slug)?.name ?? slug;
}
