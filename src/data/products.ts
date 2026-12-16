import type { Product } from "@/lib/commerce/types";

/**
 * Catalogue Ivoryblue.
 *
 * Noms, compositions et prix repris de la gamme publiée par Ivoryblue
 * (ivorybluecafe.com) et des emballages. Photos des tablettes : paquets
 * Ivoryblue (public/images/cut/paquet-*.webp, détourés, et photo/paquet-*.jpg).
 * Cafés : sachets de 300 g (public/images/cut/sachet-*.webp). Reste en image
 * d'illustration : Koofy.
 *
 * Pour ajouter un produit, copiez une entrée existante.
 * - price : prix TTC en francs CFA, nombre entier (ex. 2500 pour 2 500 F CFA).
 * - collection : "noirs", "lait-de-cajou" ou "cafes".
 * - type : "noir", "lait", "blanc" ou "cafe".
 * - featured : true pour l'afficher dans « La sélection » sur l'accueil.
 */

const cut = (name: string) => `/images/cut/${name}.webp`;
const photo = (name: string) => `/images/photo/${name}.jpg`;
/** Paquet détouré pour la carte, photo d'origine pour la galerie. */
const paquet = (name: string) => ({ image: cut(`paquet-${name}`), gallery: [photo(`paquet-${name}`)] });
/** Sachet de café détouré pour la carte, photo d'origine pour la galerie. */
const sachetCafe = (name: string) => ({ image: cut(`sachet-${name}`), gallery: [photo(`sachet-${name}`)] });
/** Idem, avec la photo du dos du paquet (composition, date de consommation retirée). */
const paquetEtDos = (name: string) => ({
  image: cut(`paquet-${name}`),
  gallery: [photo(`paquet-${name}`), photo(`dos-${name}`)],
});

const treeToBar =
  "Le cacao est cultivé en Côte d'Ivoire et transformé sur place, de l'arbre à la tablette. Une tablette entièrement végétale.";
const laitDeCajou =
  "Pas de lait de vache ici : l'apport lacté vient d'amandes de noix de cajou certifiées bio (USDA Organic) et Fair Trade, produites par Cashew Coast. Le cacao, lui, est ivoirien et transformé sur place.";
const contientCajou = "Contient des noix de cajou (fruits à coque).";
const tablette = "Tablette de 100 g";
const aDeguster = "Se déguste idéalement à 17 °C. À conserver au sec, à l'abri de la lumière.";
const aConserver = "À conserver idéalement à 17 °C, au sec et à l'abri de la lumière.";
const sachet = "Sachet refermable de 300 g";
const auSec = "Sachet refermable. À tenir au sec.";
const cafeIvoryblue =
  "Produit par Augur Industries, à la plantation Paul Braud d'Azaguié, et torréfié en Côte d'Ivoire.";
const arabusta =
  "Un mélange subtil de Robusta et d'Arabica : cet hybride aux notes grillées et cacaotées séduit par sa douceur et son corps bien présent.";

export const products: Product[] = [
  // Les noirs
  {
    slug: "n1-intense",
    name: "Intense",
    collection: "noirs",
    type: "noir",
    price: 5000,
    format: tablette,
    cacao: "100 %",
    origin: "Côte d'Ivoire",
    summary: "Le cacao ivoirien à l'état pur : 100 % cacao.",
    description: `Notre tablette la plus intense, pour les amateurs de cacao sans détour : un seul ingrédient, la fève de cacao. ${treeToBar}`,
    notes: ["100 % cacao", "Intense"],
    ingredients: "Fèves de cacao. Un seul ingrédient, rien d'autre.",
    conservation: aDeguster,
    ...paquetEtDos("intense"),
    featured: true,
  },
  {
    slug: "n2-ivoryblue",
    name: "Ivoryblue",
    collection: "noirs",
    type: "noir",
    price: 5000,
    format: "Tablette",
    cacao: "70 %",
    origin: "Côte d'Ivoire",
    summary: "Le noir qui porte le nom de la maison, à 70 % de cacao ivoirien.",
    description: `Un chocolat noir à 70 %, pour découvrir le cacao ivoirien. ${treeToBar}`,
    notes: ["70 % cacao", "Chocolat noir"],
    ...paquet("ivoryblue"),
    featured: true,
  },
  {
    slug: "caramelo",
    name: "Caramelo",
    collection: "noirs",
    type: "noir",
    price: 5000,
    format: "Tablette",
    cacao: "70 %",
    origin: "Côte d'Ivoire",
    summary: "Chocolat noir aux amandes de noix de cajou caramélisées au café.",
    description:
      "Le cacao et le café ivoiriens réunis : des amandes de noix de cajou caramélisées au café, prises dans un chocolat noir.",
    notes: ["Chocolat noir", "Cajou caramélisé", "Café"],
    allergens: contientCajou,
    ...paquet("caramelo"),
    featured: true,
  },
  {
    slug: "ninety",
    name: "Ninety",
    collection: "noirs",
    type: "noir",
    price: 5000,
    format: tablette,
    cacao: "90 %",
    origin: "Côte d'Ivoire",
    summary: "Chocolat noir à 90 % de cacao ivoirien.",
    description: `Un noir à 90 %, juste avant l'Intense. Deux ingrédients seulement : la fève de cacao et le sucre non raffiné. ${treeToBar}`,
    notes: ["90 % cacao", "Chocolat noir"],
    ingredients: "Fèves de cacao, sucre non raffiné.",
    conservation: aConserver,
    ...paquetEtDos("ninety"),
  },
  {
    slug: "salty",
    name: "Salty",
    collection: "noirs",
    type: "noir",
    price: 5000,
    format: tablette,
    cacao: "90 %",
    origin: "Côte d'Ivoire",
    summary: "Chocolat noir à 90 %, relevé d'une pointe de sel.",
    description: `Un noir à 90 % de cacao, relevé d'une pointe de sel. ${treeToBar}`,
    notes: ["90 % cacao", "Sel"],
    ingredients: "Fèves de cacao, sucre non raffiné, sel.",
    conservation: aConserver,
    ...paquetEtDos("salty"),
  },
  {
    slug: "hibis",
    name: "Hibis",
    collection: "noirs",
    type: "noir",
    price: 5000,
    format: tablette,
    cacao: "70 %",
    origin: "Côte d'Ivoire",
    summary: "Chocolat noir à 70 % aux noix de cajou.",
    description: `Un noir à 70 % de cacao, avec des noix de cajou. ${treeToBar}`,
    notes: ["70 % cacao", "Noix de cajou"],
    ingredients: "Fèves de cacao, sucre non raffiné, noix de cajou.",
    allergens: contientCajou,
    conservation: aConserver,
    ...paquetEtDos("hibis"),
  },
  {
    slug: "peps",
    name: "Peps",
    collection: "noirs",
    type: "noir",
    price: 5000,
    format: tablette,
    cacao: "70 %",
    origin: "Côte d'Ivoire",
    summary: "Chocolat noir à 70 %, sel et poivre.",
    description: `Un noir à 70 % de cacao, relevé de sel et de poivre. ${treeToBar}`,
    notes: ["70 % cacao", "Sel", "Poivre"],
    ingredients: "Fèves de cacao, sucre non raffiné, sel, poivre.",
    conservation: aConserver,
    ...paquetEtDos("peps"),
  },
  {
    slug: "shiro",
    name: "Shiro",
    collection: "noirs",
    type: "noir",
    price: 5000,
    format: tablette,
    cacao: "70 %",
    origin: "Côte d'Ivoire",
    summary: "Chocolat noir à 70 % à la noix de coco.",
    description: `Un noir à 70 % de cacao, avec de la noix de coco. ${treeToBar}`,
    notes: ["70 % cacao", "Noix de coco"],
    ingredients: "Fèves de cacao, sucre non raffiné, noix de coco.",
    conservation: aConserver,
    ...paquetEtDos("shiro"),
  },

  // Au lait de cajou
  {
    slug: "milky",
    name: "Milky",
    collection: "lait-de-cajou",
    type: "lait",
    price: 5000,
    format: tablette,
    cacao: "48 %",
    origin: "Côte d'Ivoire",
    summary: "Chocolat au lait de cajou.",
    description: `Notre chocolat au lait, version végétale. ${laitDeCajou}`,
    notes: ["Lait de cajou"],
    ingredients: "Fèves de cacao, sucre non raffiné, lait de noix de cajou.",
    allergens: contientCajou,
    conservation: aDeguster,
    ...paquetEtDos("milky"),
    featured: true,
  },
  {
    slug: "ginger",
    name: "Ginger",
    collection: "lait-de-cajou",
    type: "lait",
    price: 5000,
    format: tablette,
    cacao: "48 %",
    origin: "Côte d'Ivoire",
    summary: "Chocolat au lait de cajou et au gingembre.",
    description: `Le chocolat au lait de cajou relevé de gingembre. ${laitDeCajou}`,
    notes: ["Lait de cajou", "Gingembre"],
    ingredients: "Fèves de cacao, sucre non raffiné, lait de noix de cajou, gingembre.",
    allergens: contientCajou,
    conservation: aDeguster,
    ...paquetEtDos("ginger"),
  },
  {
    slug: "nibs",
    name: "Nibs",
    collection: "lait-de-cajou",
    type: "lait",
    price: 5000,
    format: tablette,
    cacao: "48 %",
    origin: "Côte d'Ivoire",
    summary: "Chocolat au lait de cajou et aux éclats de fèves de cacao.",
    description: `Des éclats de fèves de cacao pour le croquant, dans un chocolat au lait de cajou. ${laitDeCajou}`,
    notes: ["Lait de cajou", "Éclats de fèves"],
    ingredients: "Fèves de cacao, sucre non raffiné, lait de noix de cajou.",
    allergens: contientCajou,
    conservation: aDeguster,
    ...paquetEtDos("nibs"),
  },
  {
    slug: "koofy",
    name: "Koofy",
    collection: "lait-de-cajou",
    type: "lait",
    price: 5000,
    format: "Tablette",
    origin: "Côte d'Ivoire",
    summary: "Chocolat au lait de cajou et aux grains de café.",
    description: `Le café et le cacao ivoiriens dans une même tablette : des grains de café dans un chocolat au lait de cajou. ${laitDeCajou}`,
    notes: ["Lait de cajou", "Grains de café"],
    allergens: contientCajou,
    image: cut("tablette-lait"),
    gallery: [photo("grains-cafe"), photo("tablette-carres")],
  },

  {
    slug: "crunchic",
    name: "Crunchic",
    collection: "lait-de-cajou",
    type: "lait",
    price: 5000,
    format: tablette,
    cacao: "48 %",
    origin: "Côte d'Ivoire",
    summary: "Chocolat à 48 % de cacao, noix de cajou et riz.",
    description: `Du cacao ivoirien, des noix de cajou et du riz : quatre ingrédients, rien d'autre, pour une tablette à 48 % de cacao. ${treeToBar}`,
    notes: ["48 % cacao", "Noix de cajou", "Riz"],
    ingredients: "Fèves de cacao, noix de cajou, sucre non raffiné, riz.",
    allergens: contientCajou,
    conservation: aConserver,
    ...paquetEtDos("crunchic"),
  },

  // Les cafés
  {
    slug: "robusta-grains",
    name: "Robusta en grains",
    collection: "cafes",
    type: "cafe",
    price: 6000,
    format: sachet,
    origin: "Azaguié, Côte d'Ivoire",
    summary: "Café gourmet 100 % Robusta, en grains.",
    description: `Un café 100 % Robusta, vendu en grains pour le moudre au dernier moment. ${cafeIvoryblue}`,
    notes: ["100 % Robusta", "En grains"],
    ingredients: "Café en grains.",
    conservation: auSec,
    ...sachetCafe("robusta-grains"),
  },
  {
    slug: "robusta-moulu",
    name: "Robusta moulu",
    collection: "cafes",
    type: "cafe",
    price: 6000,
    format: sachet,
    origin: "Azaguié, Côte d'Ivoire",
    summary: "Café gourmet 100 % Robusta, moulu.",
    description: `Un café 100 % Robusta, déjà moulu, prêt à infuser. ${cafeIvoryblue}`,
    notes: ["100 % Robusta", "Moulu"],
    ingredients: "Café moulu.",
    conservation: auSec,
    ...sachetCafe("robusta-moulu"),
  },
  {
    slug: "arabusta-grains",
    name: "Arabusta en grains",
    collection: "cafes",
    type: "cafe",
    price: 8000,
    format: sachet,
    origin: "Azaguié, Côte d'Ivoire",
    summary: "Café gourmet 100 % Arabusta, en grains. Notes grillées et cacaotées.",
    description: `${arabusta} Vendu en grains, pour le moudre au dernier moment. ${cafeIvoryblue}`,
    notes: ["100 % Arabusta", "Notes grillées", "Notes cacaotées", "En grains"],
    ingredients: "Café en grains.",
    conservation: auSec,
    ...sachetCafe("arabusta-grains"),
  },
  {
    slug: "arabusta-moulu",
    name: "Arabusta moulu",
    collection: "cafes",
    type: "cafe",
    price: 8000,
    format: sachet,
    origin: "Azaguié, Côte d'Ivoire",
    summary: "Café gourmet 100 % Arabusta, moulu. Notes grillées et cacaotées.",
    description: `${arabusta} Déjà moulu, prêt à infuser. ${cafeIvoryblue}`,
    notes: ["100 % Arabusta", "Notes grillées", "Notes cacaotées", "Moulu"],
    ingredients: "Café moulu.",
    conservation: auSec,
    ...sachetCafe("arabusta-moulu"),
  },
];
