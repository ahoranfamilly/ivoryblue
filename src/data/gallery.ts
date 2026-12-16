export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

/** Dimensions réelles des fichiers dans /public/images/photo. */
export const gallery: GalleryImage[] = [
  { src: "/images/photo/tablettes-nuit.jpg", alt: "Pile de tablettes de chocolat noir sur fond sombre", width: 1600, height: 2400, caption: "Tablettes de grand cru" },
  { src: "/images/photo/truffes-grille.jpg", alt: "Truffes roulées dans le cacao, alignées", width: 1800, height: 2400, caption: "Truffes nature" },
  { src: "/images/photo/coffret-ouvert.jpg", alt: "Coffret ouvert de bonbons de chocolat", width: 1800, height: 2249, caption: "Coffret Signature" },
  { src: "/images/photo/tablette-feves.jpg", alt: "Tablette de chocolat et fèves de cacao", width: 1600, height: 2400, caption: "De la fève à la tablette" },
  { src: "/images/photo/assortiment.jpg", alt: "Assortiment de bonbons et de truffes vus du dessus", width: 1800, height: 1013, caption: "L'assortiment de la saison" },
  { src: "/images/photo/coeurs.jpg", alt: "Cœurs en chocolat au lait empilés", width: 1596, height: 2400, caption: "Cœurs praliné noisette" },
  { src: "/images/photo/copeaux.jpg", alt: "Éclats de chocolat noir", width: 1800, height: 1075, caption: "Éclats de grand cru" },
  { src: "/images/photo/chocolat-blanc.jpg", alt: "Carrés de chocolat blanc empilés avec des amandes", width: 1800, height: 2400, caption: "Blanc vanille et amande" },
  { src: "/images/photo/tablettes-noisettes.jpg", alt: "Tablettes de chocolat noir aux noisettes", width: 1800, height: 1200, caption: "Noisettes du Piémont" },
  { src: "/images/photo/tablette-eclats.jpg", alt: "Tablette de chocolat brisée", width: 1600, height: 2400, caption: "La cassure nette d'un chocolat bien tempéré" },
  { src: "/images/photo/praline-eclats.jpg", alt: "Morceaux de praliné au chocolat au lait", width: 1800, height: 1200, caption: "Praliné à l'ancienne" },
  { src: "/images/photo/coffret-bleu.jpg", alt: "Boîte de chocolats sur un fond peint en bleu", width: 1800, height: 1200, caption: "Ivoire et bleu" },
];
