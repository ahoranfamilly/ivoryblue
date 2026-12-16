import type { Metadata } from "next";
import Image from "next/image";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageIntro } from "@/components/ui/PageIntro";
import { RevealText } from "@/components/motion/RevealText";
import { Parallax } from "@/components/motion/Parallax";
import { ProcessSteps, type ProcessStep } from "@/components/pages/ProcessSteps";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Expérience",
  description:
    "Du cacaoyer à la tablette, du grain à la tasse : comment Ivoryblue transforme en Côte d'Ivoire le cacao et le café ivoiriens. Et où nous trouver à Abidjan.",
  alternates: { canonical: "/experience" },
};

const steps: ProcessStep[] = [
  {
    title: "Le cacao ivoirien",
    figure: "Côte d'Ivoire",
    text: "Nos tablettes partent de cacao cultivé en Côte d'Ivoire. Il n'est pas envoyé ailleurs pour être transformé : tout se fait sur place, de l'arbre à la tablette.",
    image: "/images/photo/tablette-feves.jpg",
    alt: "Fèves de cacao et tablette de chocolat noir",
  },
  {
    title: "La tablette",
    figure: "De 48 à 100 % de cacao",
    text: "Noires, au lait de cajou ou blanches, nos tablettes sont entièrement végétales.",
    image: "/images/photo/tablette-eclats.jpg",
    alt: "Tablette de chocolat brisée en morceaux",
  },
  {
    title: "Le lait de cajou",
    figure: "Bio et Fair Trade",
    text: "L'apport lacté vient d'amandes de noix de cajou certifiées bio (USDA Organic), Fair Trade et BRC Food, produites par Cashew Coast.",
    image: "/images/photo/tablette-carres.jpg",
    alt: "Tablettes de chocolat au lait et de chocolat noir",
  },
  {
    title: "Le café des Montagnes",
    figure: "Région de Man",
    text: "Robusta et Arabusta sont achetés directement aux producteurs des Montagnes de l'ouest. L'Arabusta est un hybride mis au point par le CNRA, le centre de recherche agronomique ivoirien.",
    image: "/images/photo/grains-cafe.jpg",
    alt: "Grains de café torréfiés",
  },
  {
    title: "La torréfaction",
    figure: "Azaguié",
    text: "Les grains sont torréfiés artisanalement, à basse température, à Azaguié, à une quarantaine de kilomètres d'Abidjan.",
    image: "/images/photo/torrefaction.jpg",
    alt: "Grains de café versés hors du torréfacteur",
  },
  {
    title: "La tasse",
    figure: "Capsules et dosettes",
    text: "Moulu, le café est conditionné en capsules, ou en dosettes d'Arabusta biodégradables qui s'utilisent sans machine.",
    image: "/images/photo/espresso.jpg",
    alt: "Espresso servi dans un verre",
  },
];

export default function ExperiencePage() {
  return (
    <PageTransition>
      <PageIntro
        kicker="Expérience"
        title="Du cacaoyer à la tablette, du grain à la tasse"
        lead="Six étapes, toutes en Côte d'Ivoire. Voici comment naissent nos chocolats et nos cafés."
        floater={{ src: "/images/cut/espresso.webp", w: 709, h: 683 }}
      />

      <section aria-label="Les étapes de fabrication" className="container-x pb-24">
        <ProcessSteps steps={steps} />
      </section>

      <section aria-labelledby="visite-titre" className="on-dark grain relative overflow-hidden bg-ganache py-28 text-ivory md:py-40">
        <Parallax speed={-40} rotate={-24} className="pointer-events-none absolute -right-10 top-16 w-40 md:right-[8%] md:w-60">
          <Image src="/images/cut/tablette-noire.webp" alt="" width={1400} height={1661} className="float-shadow" />
        </Parallax>
        <div className="container-x relative">
          <p className="t-label text-gold-pale">Nous rendre visite</p>
          <RevealText id="visite-titre" className="t-display mt-5 max-w-[13ch]">
            Avant d&apos;embarquer
          </RevealText>
          <p className="t-body mt-8 max-w-[48ch] text-ivory/70">
            Notre boutique vous attend en salle d&apos;embarquement de l&apos;aéroport
            Félix-Houphouët-Boigny : de quoi emporter un peu de Côte d&apos;Ivoire dans vos bagages.
            Le reste de l&apos;année, nous livrons à Abidjan.
          </p>
          <dl className="mt-14 grid max-w-4xl gap-x-10 gap-y-8 border-t border-ivory/15 pt-10 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <dt className="t-small text-ivory/55">Où nous trouver</dt>
              <dd className="mt-1 font-display text-xl">{site.contact.address.join(", ")}</dd>
            </div>
            {site.contact.hours.map((h) => (
              <div key={h.days}>
                <dt className="t-small text-ivory/55">{h.days}</dt>
                <dd className="mt-1 font-display text-xl t-num">{h.time}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink href="/boutique" variant="light" className="mt-14">
            Commander en ligne
          </ButtonLink>
        </div>
      </section>
    </PageTransition>
  );
}
