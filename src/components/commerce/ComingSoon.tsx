import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";

/** Affiché à la place d'une liste de produits tant que le catalogue est vide. */
export function ComingSoon() {
  return (
    <div className="flex flex-col items-center py-24 text-center">
      <Image
        src="/images/cut/tablette-noire.webp"
        alt=""
        width={1400}
        height={1661}
        className="h-auto w-24 float-shadow-sm"
      />
      <p className="t-h2 mt-10 text-ganache">Nos chocolats arrivent bientôt.</p>
      <p className="t-body mt-4 max-w-[42ch] text-cacao-soft">
        La boutique se prépare. Pour être prévenu de son ouverture ou passer une commande
        spéciale, écrivez-nous.
      </p>
      <ButtonLink href="/contact" className="mt-10">
        Nous écrire
      </ButtonLink>
    </div>
  );
}
