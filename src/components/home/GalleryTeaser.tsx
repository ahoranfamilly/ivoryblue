import Image from "next/image";
import { gallery } from "@/data/gallery";
import { Parallax } from "@/components/motion/Parallax";
import { RevealText } from "@/components/motion/RevealText";
import { TextLink } from "@/components/ui/Button";

const columns = [
  { items: [gallery[1], gallery[5]], speed: 10, offset: "" },
  { items: [gallery[3], gallery[2]], speed: -18, offset: "md:mt-40" },
  { items: [gallery[7], gallery[9]], speed: 6, offset: "md:mt-16" },
];

/** Trois colonnes de photographies qui glissent à des vitesses différentes. */
export function GalleryTeaser() {
  return (
    <section aria-labelledby="galerie-titre" className="overflow-hidden py-32 md:py-44">
      <div className="container-x mb-16 grid gap-8 md:grid-cols-12 md:items-end">
        <RevealText id="galerie-titre" className="t-display text-ganache md:col-span-7">
          Le chocolat en images
        </RevealText>
        <div className="md:col-span-4 md:col-start-9">
          <p className="t-body text-cacao-soft">
            Matières, gestes et lumière de l&apos;atelier, photographiés au fil des saisons.
          </p>
          <TextLink href="/galerie" className="mt-6">
            Ouvrir la galerie
          </TextLink>
        </div>
      </div>
      <div className="container-x grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        {columns.map((col, ci) => (
          <Parallax
            key={ci}
            speed={col.speed}
            className={`${col.offset} ${ci === 2 ? "hidden md:block" : ""}`}
          >
            <div className="space-y-4 md:space-y-6">
              {col.items.map((img) => (
                <figure key={img.src} className="group relative overflow-hidden">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    sizes="(min-width: 768px) 30vw, 48vw"
                    className="h-auto w-full transition-transform duration-[1.6s] ease-[var(--ease-silk)] group-hover:scale-[1.06]"
                  />
                  <figcaption className="t-small absolute bottom-0 left-0 translate-y-full bg-ivory px-4 py-2 transition-transform duration-700 ease-[var(--ease-silk)] group-hover:translate-y-0">
                    {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Parallax>
        ))}
      </div>
    </section>
  );
}
