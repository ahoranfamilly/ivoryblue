import type { Product } from "@/lib/commerce/types";

/**
 * Catalogue des produits.
 *
 * La liste est vide : la boutique affiche « Les chocolats arrivent bientôt »
 * et les sections qui présentent des produits restent masquées.
 *
 * Pour ajouter un produit, copiez le modèle ci-dessous dans le tableau.
 * - price : prix TTC en francs CFA, nombre entier (ex. 8000 pour 8 000 F CFA).
 * - collection : "grands-crus", "bonbons", "truffes" ou "coffrets".
 * - type : "noir", "lait", "blanc" ou "assortiment".
 * - image : visuel détouré (fond transparent), placé dans public/images/cut/.
 * - gallery : photographies placées dans public/images/photo/.
 * - featured : true pour l'afficher dans « La sélection de la saison » sur l'accueil.
 *
 * {
 *   slug: "madagascar-72",
 *   name: "Madagascar 72 %",
 *   collection: "grands-crus",
 *   type: "noir",
 *   price: 8000,
 *   format: "Tablette de 85 g",
 *   cacao: "72 %",
 *   origin: "Madagascar",
 *   summary: "Une phrase courte qui donne envie.",
 *   description: "Un paragraphe qui raconte le produit.",
 *   notes: ["Framboise", "Agrumes"],
 *   ingredients: "Fèves de cacao, sucre de canne, beurre de cacao.",
 *   allergens: "Peut contenir des traces de fruits à coque, de lait et de soja.",
 *   conservation: "À conserver entre 16 et 18 °C, à l'abri de la lumière.",
 *   pairing: "Un thé noir fumé.",
 *   image: "/images/cut/tablette-noire.webp",
 *   gallery: ["/images/photo/tablette-feves.jpg"],
 *   featured: true,
 * },
 */
export const products: Product[] = [];
