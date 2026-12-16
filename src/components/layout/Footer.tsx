import Link from "next/link";
import { collections } from "@/data/collections";
import { site } from "@/config/site";
import { LogoMark } from "./Logo";

const maison = [
  { href: "/notre-histoire", label: "Notre histoire" },
  { href: "/experience", label: "Savoir-faire" },
  { href: "/galerie", label: "Galerie" },
  { href: "/contact", label: "Contact" },
];

const compte = [
  { href: "/boutique", label: "Toute la boutique" },
  { href: "/favoris", label: "Vos favoris" },
  { href: "/panier", label: "Votre panier" },
];

export function Footer() {
  return (
    <footer className="on-dark grain relative overflow-hidden bg-ganache text-ivory/80">
      <div className="container-x relative grid gap-14 pb-10 pt-24 md:grid-cols-12">
        <div className="md:col-span-4">
          <LogoMark className="h-10 w-auto text-gold-pale [--logo-accent:#9fb3d6]" />
          <p className="t-lead mt-8 max-w-xs text-ivory">
            Café et chocolat 100 % ivoiriens, de l&apos;arbre à la tasse.
          </p>
        </div>

        <nav aria-label="La maison" className="md:col-span-2">
          <h2 className="t-label text-gold-pale">La maison</h2>
          <ul className="mt-5 space-y-2.5">
            {maison.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="t-small link-draw">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Collections" className="md:col-span-2">
          <h2 className="t-label text-gold-pale">Collections</h2>
          <ul className="mt-5 space-y-2.5">
            {collections.map((c) => (
              <li key={c.slug}>
                <Link href={`/collections/${c.slug}`} className="t-small link-draw">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Boutique" className="md:col-span-2">
          <h2 className="t-label text-gold-pale">Boutique</h2>
          <ul className="mt-5 space-y-2.5">
            {compte.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="t-small link-draw">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <h2 className="t-label text-gold-pale">La boutique</h2>
          <address className="t-small mt-5 not-italic leading-relaxed">
            {site.contact.address.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            {site.contact.email && (
              <a href={`mailto:${site.contact.email}`} className="link-draw mt-3 inline-block">
                {site.contact.email}
              </a>
            )}
          </address>
        </div>
      </div>

      {/* Le nom de la maison, en très grand, coupé par le bas de page */}
      <div aria-hidden className="pointer-events-none select-none overflow-hidden">
        <p className="container-x translate-y-[18%] font-display text-[clamp(5rem,21vw,22rem)] leading-[0.8] tracking-[-0.04em] text-ivory/[0.07]">
          Ivoryblue
        </p>
      </div>

      <div className="container-x relative flex flex-col gap-3 border-t border-ivory/10 py-7 t-small text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
        <p>© {site.name}, café et chocolat de Côte d&apos;Ivoire. Prix en francs CFA, TTC.</p>
        <ul className="flex gap-6">
          {site.social.map((s) => (
            <li key={s.label}>
              <a href={s.href} className="link-draw" target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
