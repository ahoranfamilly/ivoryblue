import type { Collection } from "@/lib/commerce/types";

export const collections: Collection[] = [
  {
    slug: "grands-crus",
    name: "Les grands crus",
    short: "Tablettes d'origine",
    description:
      "Une fève, un terroir, une tablette. Nous torréfions chaque origine séparément pour garder intacte la signature de sa plantation.",
    image: "/images/cut/tablette-noire.webp",
    photo: "/images/photo/tablette-feves.jpg",
  },
  {
    slug: "bonbons",
    name: "Bonbons de chocolat",
    short: "Ganaches et pralinés",
    description:
      "Des ganaches infusées à froid et des pralinés broyés à la meule, enrobés d'une coque fine qui cède sans résister.",
    image: "/images/cut/bonbon-or.webp",
    photo: "/images/photo/assortiment.jpg",
  },
  {
    slug: "truffes",
    name: "Truffes",
    short: "Roulées à la main",
    description:
      "Une ganache crémeuse roulée à la main, puis passée dans un cacao pur, non sucré. La plus ancienne recette de la maison.",
    image: "/images/cut/truffe-1.webp",
    photo: "/images/photo/truffes-grille.jpg",
  },
  {
    slug: "coffrets",
    name: "Coffrets",
    short: "À offrir",
    description:
      "Des écrins composés à la main, pièce par pièce, pour offrir un parcours complet de la maison.",
    image: "/images/cut/coffret-signature.webp",
    photo: "/images/photo/coffret-ouvert.jpg",
  },
];
