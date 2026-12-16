import type { Collection } from "@/lib/commerce/types";

export const collections: Collection[] = [
  {
    slug: "noirs",
    name: "Les noirs",
    short: "De 70 à 100 % de cacao",
    description:
      "Du cacao cultivé en Côte d'Ivoire et transformé sur place, de l'arbre à la tablette. De l'Ivoryblue à 70 % à l'Intense, 100 % cacao.",
    image: "/images/cut/paquet-intense.webp",
    photo: "/images/photo/tablette-feves.jpg",
  },
  {
    slug: "lait-de-cajou",
    name: "Au lait de cajou",
    short: "Entièrement végétales",
    description:
      "Pas de lait de vache dans nos tablettes au lait : l'apport lacté vient d'amandes de noix de cajou certifiées bio et Fair Trade.",
    image: "/images/cut/paquet-milky.webp",
    photo: "/images/photo/tablette-carres.jpg",
  },
  {
    slug: "cafes",
    name: "Les cafés",
    short: "Robusta et Arabusta, grains ou moulu",
    description:
      "Robusta et Arabusta des Montagnes de l'ouest ivoirien, achetés directement aux producteurs et torréfiés artisanalement à Azaguié.",
    image: "/images/cut/sachet-arabusta-grains.webp",
    photo: "/images/photo/torrefaction.jpg",
  },
];
