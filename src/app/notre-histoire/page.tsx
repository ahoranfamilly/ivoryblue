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
    "L'histoire d'Ivoryblue : le premier espresso 100 % ivoirien, lancé à Abidjan en 2016, puis des tablettes de chocolat faites en Côte d'Ivoire, de l'arbre à la tablette.",
  alternates: { canonical: "/notre-histoire" },
};

const timeline: TimelineEntry[] = [
  {
    year: "2014",
    title: "Le projet commence",
    text: "André Braud-Mensah, ingénieur en télécommunications, se lance un défi : produire en Côte d'Ivoire un café torréfié sur place, au lieu d'exporter des grains bruts.",
  },
  {
    year: "2015",
    title: "Augurindustrie voit le jour",
    text: "André Braud-Mensah fonde Augurindustrie, la société qui porte la marque Ivoryblue.",
  },
  {
    year: "2016",
    title: "Le premier espresso 100 % ivoirien",
    text: "Ivoryblue lance ses capsules : du Robusta et de l'Arabusta de la région des Montagnes, torréfiés à Azaguié.",
  },
  {
    year: "2018",
    title: "La dosette d'Arabusta",
    text: "Ivoryblue lance la première dosette de café Arabusta : biodégradable, elle s'utilise sans machine.",
  },
  {
    year: "2025",
    title: "Le chocolat à l'honneur",
    text: "À l'occasion du Salon du chocolat de Paris, France 24 consacre un reportage au chocolat Ivoryblue, fait en Côte d'Ivoire du cacaoyer à la tablette.",
  },
];

const values = [
  {
    title: "La source",
    text: "Nos cafés sont achetés directement aux producteurs de la région des Montagnes. Notre cacao est ivoirien.",
    image: { src: "/images/cut/tablette-noire.webp", w: 1400, h: 1661 },
  },
  {
    title: "Le végétal",
    text: "Nos tablettes sont entièrement végétales : le lait y vient d'amandes de noix de cajou certifiées bio et Fair Trade.",
    image: { src: "/images/cut/tablette-lait.webp", w: 1400, h: 1661 },
  },
  {
    title: "Le pays",
    text: "Torréfaction à Azaguié, tablettes faites en Côte d'Ivoire : ce qui pousse ici est transformé ici.",
    image: { src: "/images/cut/espresso.webp", w: 709, h: 683 },
  },
];

export default function StoryPage() {
  return (
    <PageTransition>
      <PageIntro
        kicker="Notre histoire"
        title="Ivoirien, du grain à la tasse"
        floater={{ src: "/images/cut/tablette-blanche.webp", w: 1300, h: 1559 }}
      />

      <section aria-labelledby="nom-titre" className="container-x grid items-center gap-14 pb-32 md:grid-cols-12 md:pb-44">
        <div className="md:col-span-6">
          <ZoomReveal className="aspect-[4/5]">
            <Image
              src="/images/photo/grains-bol.jpg"
              alt="Bol rempli de grains de café torréfiés"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </ZoomReveal>
        </div>
        <div className="md:col-span-5 md:col-start-8">
          <RevealText id="nom-titre" className="t-h1 text-ganache">
            L&apos;idée de départ
          </RevealText>
          <div className="t-body mt-8 space-y-5 text-cacao-soft">
            <p>
              La Côte d&apos;Ivoire cultive le café et le cacao, mais une grande part de ses grains
              partait sans être transformée. C&apos;était le cas de l&apos;Arabusta, un café mis au
              point par le Centre national de recherche agronomique ivoirien.
            </p>
            <p>
              André Braud-Mensah a voulu faire l&apos;inverse. Ivoryblue achète ses grains
              directement aux producteurs des Montagnes de l&apos;ouest, les torréfie à Azaguié et
              les vend en grains ou moulus. Le cacao a suivi le même chemin : nos tablettes sont
              faites en Côte d&apos;Ivoire, de l&apos;arbre à la tablette.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="frise-titre" className="bg-cream/60 py-28 md:py-40">
        <div className="container-x">
          <RevealText id="frise-titre" className="t-display mb-20 max-w-[14ch] text-ganache md:mb-28">
            Les grandes étapes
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
            <ButtonLink href="/boutique" variant="light">
              Voir la boutique
            </ButtonLink>
            <ButtonLink href="/experience" variant="outline-light">
              Notre savoir-faire
            </ButtonLink>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
