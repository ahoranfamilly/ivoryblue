import type { Metadata } from "next";
import Image from "next/image";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageIntro } from "@/components/ui/PageIntro";
import { ZoomReveal } from "@/components/motion/ZoomReveal";
import { Parallax } from "@/components/motion/Parallax";
import { RevealText } from "@/components/motion/RevealText";
import { Timeline, type TimelineEntry } from "@/components/pages/Timeline";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Notre histoire",
  description:
    "L'histoire d'Ivoryblue, maison de chocolat fondée dans un ancien atelier de reliure d'Abidjan : nos origines, nos fèves et nos valeurs.",
  alternates: { canonical: "/notre-histoire" },
};

const timeline: TimelineEntry[] = [
  {
    year: "2009",
    title: "Un atelier de reliure devient chocolaterie",
    text: "Trois tables de marbre, une tempéreuse d'occasion et une vitrine sur la rue. Les premières truffes sont vendues au poids, le samedi matin.",
  },
  {
    year: "2012",
    title: "Le premier voyage à Madagascar",
    text: "Nous rencontrons la coopérative du Sambirano avec laquelle nous travaillons toujours. Depuis, nous achetons nos fèves en direct, au-dessus du cours.",
  },
  {
    year: "2016",
    title: "La torréfaction à l'atelier",
    text: "Un petit torréfacteur à tambour s'installe au fond de l'atelier. Chaque origine est désormais torréfiée séparément, à sa propre courbe.",
  },
  {
    year: "2020",
    title: "Le coffret Signature",
    text: "Neuf bonbons, un livret, un ordre de dégustation. Le coffret devient la manière la plus simple de découvrir la maison.",
  },
  {
    year: "2024",
    title: "L'atelier ouvre ses portes",
    text: "Le samedi matin, nous accueillons désormais de petits groupes pour suivre une fève jusqu'à l'écrin.",
  },
];

const values = [
  {
    title: "La source",
    text: "Nous connaissons chaque plantation dont nous travaillons les fèves, et nous la payons au juste prix.",
    image: { src: "/images/cut/feve-noire.webp", w: 437, h: 429 },
  },
  {
    title: "Le temps",
    text: "Soixante-douze heures de conchage, vingt-quatre heures de repos pour une ganache. Nous ne raccourcissons rien.",
    image: { src: "/images/cut/truffe-3.webp", w: 431, h: 444 },
  },
  {
    title: "La main",
    text: "Chaque bonbon est moulé, rempli, scellé et décoré à la main, par l'équipe de six personnes qui compose l'atelier.",
    image: { src: "/images/cut/filigrane.webp", w: 453, h: 420 },
  },
];

export default function StoryPage() {
  return (
    <PageTransition>
      <PageIntro
        kicker="Notre histoire"
        title="Une maison, une seule exigence : le goût juste"
        floater={{ src: "/images/cut/truffe-2.webp", w: 449, h: 426 }}
      />

      <section aria-labelledby="nom-titre" className="container-x grid items-center gap-14 pb-32 md:grid-cols-12 md:pb-44">
        <div className="md:col-span-6">
          <ZoomReveal className="aspect-[4/5]">
            <Image
              src="/images/photo/tablette-feves.jpg"
              alt="Tablette de chocolat noir posée parmi des fèves de cacao"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </ZoomReveal>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <RevealText id="nom-titre" className="t-h1 text-ganache">
            Pourquoi Ivoryblue
          </RevealText>
          <div className="t-body mt-8 space-y-5 text-cacao-soft">
            <p>
              L&apos;ivoire, c&apos;est la couleur du beurre de cacao pur, la matière la plus
              précieuse de la fève. Le bleu, c&apos;est celui de l&apos;heure où nous commençons
              le tempérage, avant l&apos;aube, quand l&apos;atelier est encore frais.
            </p>
            <p>
              Depuis 2009, nous travaillons ainsi : tôt, lentement, et en petite quantité. Nous
              préférons manquer d&apos;un chocolat en fin de journée plutôt que d&apos;en préparer
              trop à l&apos;avance.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="frise-titre" className="bg-cream/60 py-28 md:py-40">
        <div className="container-x">
          <RevealText id="frise-titre" className="t-display mb-20 max-w-[14ch] text-ganache md:mb-28">
            Quinze ans d&apos;atelier
          </RevealText>
          <Timeline entries={timeline} />
        </div>
      </section>

      <section aria-labelledby="valeurs-titre" className="container-x py-32 md:py-44">
        <RevealText id="valeurs-titre" className="t-display mb-20 text-ganache">
          Ce qui ne change pas
        </RevealText>
        <ul className="grid gap-16 md:grid-cols-3 md:gap-10">
          {values.map((v, i) => (
            <li key={v.title} className="relative border-t border-cacao/15 pt-10">
              <Parallax speed={-30 - i * 15} rotate={16} className="mb-8 w-24">
                <Image src={v.image.src} alt="" width={v.image.w} height={v.image.h} className="float-shadow-sm" />
              </Parallax>
              <h3 className="t-h2 text-ganache">{v.title}</h3>
              <p className="t-body mt-4 max-w-[34ch] text-cacao-soft">{v.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="on-dark grain bg-ganache py-28 text-ivory md:py-36">
        <div className="container-x flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <h2 className="t-h1 max-w-[18ch]">Le meilleur moyen de nous connaître reste de goûter.</h2>
          <div className="flex flex-wrap gap-4">
            <ButtonLink href="/boutique/coffret-signature" variant="light">
              Voir le coffret Signature
            </ButtonLink>
            <ButtonLink href="/experience" variant="outline-light">
              Visiter l&apos;atelier
            </ButtonLink>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
