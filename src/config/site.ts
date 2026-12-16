/**
 * Identité et coordonnées de la marque.
 * Tous les textes « institutionnels » se modifient ici, en un seul endroit.
 */
export const site = {
  name: "Ivoryblue",
  tagline: "Maison de chocolat",
  description:
    "Ivoryblue, maison de chocolat fin. Tablettes de grand cru, bonbons, truffes et coffrets façonnés à la main, de la fève à l'écrin.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://ivoryblue.example",
  locale: "fr_FR",
  currency: "EUR",
  contact: {
    email: "bonjour@ivoryblue.example",
    phone: "+33 1 00 00 00 00",
    address: ["12, rue des Artisans", "75003 Paris"],
    hours: [
      { days: "Mardi au samedi", time: "10 h – 19 h" },
      { days: "Dimanche", time: "10 h – 13 h" },
    ],
  },
  social: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "Pinterest", href: "https://pinterest.com" },
  ],
  shipping: {
    freeFrom: 8000, // centimes
    flat: 790,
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
