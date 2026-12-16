import Image from "next/image";
import { ButtonLink, TextLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[80svh] flex-col items-center justify-center pt-[var(--header-h)] text-center">
      <Image src="/images/cut/tablette-noire.webp" alt="" width={1400} height={1661} className="drift w-28 float-shadow" />
      <h1 className="t-display mt-10 text-ganache">Cette page n&apos;existe pas.</h1>
      <p className="t-body mt-6 max-w-[42ch] text-cacao-soft">
        Le lien est peut-être ancien, ou le chocolat n&apos;est plus à la carte. La boutique, elle,
        est toujours ouverte.
      </p>
      <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
        <ButtonLink href="/boutique">Voir la boutique</ButtonLink>
        <TextLink href="/">Retour à l&apos;accueil</TextLink>
      </div>
    </div>
  );
}
