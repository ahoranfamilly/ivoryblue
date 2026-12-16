export interface GalleryImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

/** Dimensions réelles des fichiers dans /public/images/photo. */
export const gallery: GalleryImage[] = [
  { src: "/images/photo/tablettes-nuit.jpg", alt: "Pile de tablettes de chocolat noir sur fond sombre", width: 1600, height: 2400, caption: "Tablettes noires" },
  { src: "/images/photo/torrefaction.jpg", alt: "Grains de café versés hors du torréfacteur", width: 1800, height: 1202, caption: "La torréfaction" },
  { src: "/images/photo/tablette-carres.jpg", alt: "Tablettes de chocolat au lait et de chocolat noir", width: 1600, height: 2400, caption: "Au lait de cajou" },
  { src: "/images/photo/tablette-feves.jpg", alt: "Tablette de chocolat et fèves de cacao", width: 1600, height: 2400, caption: "Du cacaoyer à la tablette" },
  { src: "/images/photo/grains-cafe.jpg", alt: "Grains de café torréfiés, vus de près", width: 1800, height: 1373, caption: "Grains de café" },
  { src: "/images/photo/tasse-bois.jpg", alt: "Tasse de café noir vue du dessus, sur une table en bois", width: 1600, height: 2400, caption: "Une tasse de café noir" },
  { src: "/images/photo/copeaux.jpg", alt: "Éclats de chocolat noir", width: 1800, height: 1075, caption: "Éclats de chocolat noir" },
  { src: "/images/photo/grains-bol.jpg", alt: "Bol rempli de grains de café torréfiés", width: 1800, height: 2400, caption: "Grains torréfiés" },
  { src: "/images/photo/chocolat-blanc.jpg", alt: "Carrés de chocolat blanc empilés", width: 1800, height: 2400, caption: "Chocolat blanc" },
  { src: "/images/photo/espresso.jpg", alt: "Espresso servi dans un verre sur sa soucoupe", width: 1800, height: 1030, caption: "Espresso" },
  { src: "/images/photo/tablette-eclats.jpg", alt: "Tablette de chocolat brisée", width: 1600, height: 2400, caption: "La cassure d'une tablette" },
  { src: "/images/photo/cappuccino.jpg", alt: "Cappuccino dans une tasse blanche, sur fond sombre", width: 1800, height: 1200, caption: "Cappuccino" },
];
