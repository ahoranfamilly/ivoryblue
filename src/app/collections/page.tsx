import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getCollections, getProductsByCollection } from "@/lib/catalog";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageIntro } from "@/components/ui/PageIntro";
import { Parallax } from "@/components/motion/Parallax";
import { ZoomReveal } from "@/components/motion/ZoomReveal";
import { RevealText } from "@/components/motion/RevealText";
import { IconArrow } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Les collections Ivoryblue : tablettes de chocolat noir, tablettes vegan au lait de cajou et cafés Robusta et Arabusta en grains ou moulus.",
  alternates: { canonical: "/collections" },
};

export default async function CollectionsPage() {
  const collections = await getCollections();
  const counts = await Promise.all(collections.map((c) => getProductsByCollection(c.slug)));

  return (
    <PageTransition>
      <PageIntro
        kicker="Collections"
        title="Trois façons de goûter la Côte d'Ivoire"
        lead="Le cacao en tablettes noires ou au lait de cajou, le café en grains ou moulu. Choisissez par où commencer."
      />

      <div className="container-x space-y-28 pb-32 md:space-y-44 md:pb-44">
        {collections.map((c, i) => {
          const reverse = i % 2 === 1;
          return (
            <section key={c.slug} aria-labelledby={`col-${c.slug}`} className="grid items-center gap-10 md:grid-cols-12 md:gap-8">
              <div className={`relative md:col-span-7 ${reverse ? "md:order-2 md:col-start-6" : ""}`}>
                <ZoomReveal className="aspect-[4/5] md:aspect-[5/6]">
                  <Image
                    src={c.photo}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 55vw, 100vw"
                    className="object-cover"
                  />
                </ZoomReveal>
                <Parallax
                  speed={-50}
                  rotate={18}
                  className={`pointer-events-none absolute -bottom-10 w-[38%] ${reverse ? "-left-6 md:-left-16" : "-right-6 md:-right-16"}`}
                >
                  <Image src={c.image} alt="" width={600} height={600} className="h-auto w-full float-shadow" />
                </Parallax>
              </div>
              <div className={`md:col-span-4 ${reverse ? "md:order-1 md:col-start-1" : "md:col-start-9"}`}>
                <p className="t-label text-gold-ink">{c.short}</p>
                <RevealText id={`col-${c.slug}`} className="t-h1 mt-4 text-ganache">
                  {c.name}
                </RevealText>
                <p className="t-body mt-6 text-cacao-soft">{c.description}</p>
                <Link href={`/collections/${c.slug}`} className="group t-label mt-10 inline-flex items-center gap-3">
                  <span className="link-draw group-hover:[background-size:100%_1px]">
                    {counts[i].length > 0 ? `Voir les ${counts[i].length} créations` : "Voir la collection"}
                  </span>
                  <IconArrow width={16} height={16} className="transition-transform duration-500 group-hover:translate-x-1.5" />
                </Link>
              </div>
            </section>
          );
        })}
      </div>
    </PageTransition>
  );
}
