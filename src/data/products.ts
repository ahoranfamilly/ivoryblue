import type { Product } from "@/lib/commerce/types";

/**
 * Catalogue Ivoryblue.
 *
 * Noms, compositions et prix repris de la gamme publiée par Ivoryblue
 * (ivorybluecafe.com). Les poids des tablettes et les photos de produits
 * restent à fournir : les visuels actuels sont des images d'illustration.
 *
 * Pour ajouter un produit, copiez une entrée existante.
 * - price : prix TTC en francs CFA, nombre entier (ex. 2500 pour 2 500 F CFA).
 * - collection : "noirs", "lait-de-cajou" ou "cafes".
 * - type : "noir", "lait", "blanc" ou "cafe".
 * - featured : true pour l'afficher dans « La sélection » sur l'accueil.
 */

const cut = (name: string) => `/images/cut/${name}.webp`;
const photo = (name: string) => `/images/photo/${name}.jpg`;

const treeToBar =
  "Le cacao est cultivé en Côte d'Ivoire et transformé sur place, de l'arbre à la tablette. Une tablette entièrement végétale.";
const laitDeCajou =
  "Pas de lait de vache ici : l'apport lacté vient d'amandes de noix de cajou certifiées bio (USDA Organic) et Fair Trade, produites par Cashew Coast. Le cacao, lui, est ivoirien et transformé sur place.";
const contientCajou = "Contient des noix de cajou (fruits à coque).";
const capsules =
  "Des grains achetés directement aux producteurs, torréfiés artisanalement à basse température à Azaguié, puis moulus et conditionnés en capsules.";

export const products: Product[] = [
  // Les noirs
  {
    slug: "n1-intense",
    name: "N°1 Intense",
    collection: "noirs",
    type: "noir",
    price: 3000,
    format: "Tablette",
    cacao: "100 %",
    origin: "Côte d'Ivoire",
    summary: "Le cacao ivoirien à l'état pur : 100 % cacao.",
    description: `Notre tablette la plus intense, pour les amateurs de cacao sans détour. ${treeToBar}`,
    notes: ["100 % cacao", "Intense"],
    image: cut("tablette-noire"),
    gallery: [photo("tablette-feves"), photo("copeaux"), photo("tablettes-nuit")],
  },
  {
    slug: "n2-ivoryblue",
    name: "N°2 Ivoryblue",
    collection: "noirs",
    type: "noir",
    price: 2500,
    format: "Tablette",
    cacao: "70 %",
    origin: "Côte d'Ivoire",
    summary: "Le noir qui porte le nom de la maison, à 70 % de cacao ivoirien.",
    description: `Un chocolat noir à 70 %, pour découvrir le cacao ivoirien. ${treeToBar}`,
    notes: ["70 % cacao", "Chocolat noir"],
    image: cut("tablette-noire"),
    gallery: [photo("tablettes-nuit"), photo("tablette-eclats"), photo("tablette-feves")],
    featured: true,
  },
  {
    slug: "caramelo",
    name: "Caramelo",
    collection: "noirs",
    type: "noir",
    price: 3500,
    format: "Tablette",
    origin: "Côte d'Ivoire",
    summary: "Chocolat noir aux amandes de noix de cajou caramélisées au café.",
    description:
      "Le cacao et le café ivoiriens réunis : des amandes de noix de cajou caramélisées au café, prises dans un chocolat noir.",
    notes: ["Chocolat noir", "Cajou caramélisé", "Café"],
    allergens: contientCajou,
    image: cut("tablette-noire"),
    gallery: [photo("tablette-eclats"), photo("grains-cafe"), photo("copeaux")],
    featured: true,
  },

  // Au lait de cajou
  {
    slug: "milky",
    name: "Milky",
    collection: "lait-de-cajou",
    type: "lait",
    price: 2500,
    format: "Tablette",
    origin: "Côte d'Ivoire",
    summary: "Chocolat au lait de cajou.",
    description: `Notre chocolat au lait, version végétale. ${laitDeCajou}`,
    notes: ["Lait de cajou"],
    allergens: contientCajou,
    image: cut("tablette-lait"),
    gallery: [photo("tablette-carres"), photo("tablette-eclats")],
  },
  {
    slug: "ginger",
    name: "Ginger",
    collection: "lait-de-cajou",
    type: "lait",
    price: 2500,
    format: "Tablette",
    origin: "Côte d'Ivoire",
    summary: "Chocolat au lait de cajou et au gingembre.",
    description: `Le chocolat au lait de cajou relevé de gingembre. ${laitDeCajou}`,
    notes: ["Lait de cajou", "Gingembre"],
    allergens: contientCajou,
    image: cut("tablette-lait"),
    gallery: [photo("tablette-carres"), photo("copeaux")],
  },
  {
    slug: "nibs",
    name: "Nibs",
    collection: "lait-de-cajou",
    type: "lait",
    price: 2500,
    format: "Tablette",
    origin: "Côte d'Ivoire",
    summary: "Chocolat au lait de cajou et aux éclats de fèves de cacao.",
    description: `Des éclats de fèves de cacao pour le croquant, dans un chocolat au lait de cajou. ${laitDeCajou}`,
    notes: ["Lait de cajou", "Éclats de fèves"],
    allergens: contientCajou,
    image: cut("tablette-lait"),
    gallery: [photo("tablette-feves"), photo("tablette-carres")],
  },
  {
    slug: "koofy",
    name: "Koofy",
    collection: "lait-de-cajou",
    type: "lait",
    price: 2500,
    format: "Tablette",
    origin: "Côte d'Ivoire",
    summary: "Chocolat au lait de cajou et aux grains de café.",
    description: `Le café et le cacao ivoiriens dans une même tablette : des grains de café dans un chocolat au lait de cajou. ${laitDeCajou}`,
    notes: ["Lait de cajou", "Grains de café"],
    allergens: contientCajou,
    image: cut("tablette-lait"),
    gallery: [photo("grains-cafe"), photo("tablette-carres")],
    featured: true,
  },
  {
    slug: "shiro",
    name: "Shiro",
    collection: "lait-de-cajou",
    type: "blanc",
    price: 3000,
    format: "Tablette",
    origin: "Côte d'Ivoire",
    summary: "Chocolat blanc au lait d'amandes de noix de cajou.",
    description: `Un chocolat blanc sans lait de vache, fait au lait d'amandes de noix de cajou. ${laitDeCajou}`,
    notes: ["Chocolat blanc", "Lait de cajou"],
    allergens: contientCajou,
    image: cut("tablette-blanche"),
    gallery: [photo("chocolat-blanc"), photo("tablette-blanche-fond")],
  },

  // Les cafés
  {
    slug: "pur-robusta-man",
    name: "Pur Robusta Région de Man",
    collection: "cafes",
    type: "cafe",
    price: 3500,
    format: "Black Edition, boîte de 10 capsules",
    origin: "Région de Man",
    summary: "Un robusta pure origine des Montagnes de l'ouest ivoirien. Intensité 2 sur 5.",
    description: `Un robusta pure origine de la région de Man, dans les Montagnes de l'ouest ivoirien. ${capsules}`,
    notes: ["Robusta", "Pure origine", "Intensité 2/5"],
    image: cut("espresso"),
    gallery: [photo("torrefaction"), photo("grains-cafe"), photo("espresso")],
  },
  {
    slug: "arabusta-man",
    name: "Arabusta Région de Man",
    collection: "cafes",
    type: "cafe",
    price: 4000,
    format: "Black Edition, boîte de 10 capsules",
    origin: "Région de Man",
    summary: "L'Arabusta, un café né en Côte d'Ivoire, cultivé dans les Montagnes de l'ouest.",
    description: `L'Arabusta est un hybride mis au point par le Centre national de recherche agronomique (CNRA) de Côte d'Ivoire, longtemps exporté sans être transformé. Nous le torréfions ici. ${capsules}`,
    notes: ["Arabusta", "Pure origine"],
    image: cut("espresso"),
    gallery: [photo("grains-bol"), photo("cappuccino"), photo("torrefaction")],
    featured: true,
  },
  {
    slug: "robusta-daloa",
    name: "Robusta Daloa",
    collection: "cafes",
    type: "cafe",
    price: 4000,
    format: "Édition limitée, boîte de 10 capsules",
    origin: "Daloa",
    summary: "Un robusta de la région de Daloa, en édition limitée.",
    description: `Une origine proposée en quantité limitée. ${capsules}`,
    notes: ["Robusta", "Édition limitée"],
    image: cut("espresso"),
    gallery: [photo("tasse-bois"), photo("grains-cafe")],
  },
  {
    slug: "robusta-robaina",
    name: "Robusta Robaïna",
    collection: "cafes",
    type: "cafe",
    price: 3500,
    format: "Boîte de 10 capsules",
    origin: "Côte d'Ivoire",
    summary: "Un robusta ivoirien, l'édition Robaïna.",
    description: capsules,
    notes: ["Robusta"],
    image: cut("espresso"),
    gallery: [photo("espresso-outils"), photo("grains-bol")],
  },
  {
    slug: "robusta-touba",
    name: "Robusta Touba",
    collection: "cafes",
    type: "cafe",
    price: 3500,
    format: "Boîte de 10 capsules",
    origin: "Touba",
    summary: "Un robusta de la région de Touba.",
    description: capsules,
    notes: ["Robusta"],
    image: cut("espresso"),
    gallery: [photo("espresso"), photo("torrefaction")],
  },
];
