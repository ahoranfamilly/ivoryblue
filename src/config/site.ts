/**
 * Identité et coordonnées de la marque.
 * Tous les textes « institutionnels » se modifient ici, en un seul endroit.
 */
export const site = {
  name: "Ivoryblue",
  tagline: "Café et chocolat de Côte d'Ivoire",
  description:
    "Ivoryblue, café et chocolat 100 % ivoiriens. Tablettes vegan au cacao de Côte d'Ivoire et au lait de cajou, cafés pure origine de la région de Man, torréfiés à Azaguié.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ivoryblue.example",
  locale: "fr_FR",
  currency: "XOF",
  contact: {
    // E-mail et téléphone : à renseigner. Laissés vides, ils ne s'affichent pas.
    email: "" as string,
    phone: "" as string,
    // La boutique se trouve en salle d'embarquement : accessible aux voyageurs uniquement.
    address: ["Aéroport international Félix-Houphouët-Boigny", "Salle d'embarquement, Abidjan"],
    // Horaires : à renseigner. Laissés vides, ils ne s'affichent pas.
    hours: [] as { days: string; time: string }[],
  },
  // Réseaux sociaux. Le compte Instagram figure au dos des paquets.
  social: [{ label: "Instagram", href: "https://www.instagram.com/ivorybluemoments/" }] as {
    label: string;
    href: string;
  }[],
  shipping: {
    freeFrom: 50000, // francs CFA
    flat: 5000,
  },
} as const;

export const mainNav = [
  { href: "/notre-histoire", label: "Notre histoire" },
  { href: "/collections", label: "Collections" },
  { href: "/boutique", label: "Boutique" },
  { href: "/experience", label: "Expérience" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" },
] as const;
