import { Parallax } from "@/components/motion/Parallax";
import { RevealText } from "@/components/motion/RevealText";
import { TextLink } from "@/components/ui/Button";
import { BrandFilm } from "@/components/home/BrandFilm";

/** Le film de la plantation, à côté de son titre. */
export function GalleryTeaser() {
  return (
    <section aria-labelledby="galerie-titre" className="overflow-hidden py-32 md:py-44">
      <div className="container-x grid gap-12 md:grid-cols-12 md:items-center md:gap-8">
        <div className="md:col-span-6">
          <RevealText id="galerie-titre" className="t-display text-ganache">
            Cacao et café en images
          </RevealText>
          <p className="t-body mt-8 max-w-[38ch] text-cacao-soft">
            Dans le Moyen-Comoé, les cabosses sont récoltées et ouvertes à la main, puis les fèves
            fermentent sous des feuilles de bananier avant d&apos;être séchées.
          </p>
          <TextLink href="/galerie" className="mt-6">
            Ouvrir la galerie
          </TextLink>
        </div>
        <Parallax speed={8} className="md:col-span-5 md:col-start-8">
          <BrandFilm />
        </Parallax>
      </div>
    </section>
  );
}
