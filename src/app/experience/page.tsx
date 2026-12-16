import type { Metadata } from "next";
import Image from "next/image";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageIntro } from "@/components/ui/PageIntro";
import { RevealText } from "@/components/motion/RevealText";
import { Parallax } from "@/components/motion/Parallax";
import { ProcessSteps, type ProcessStep } from "@/components/pages/ProcessSteps";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Expérience",
  description:
    "De la fève à l'écrin : torréfaction, conchage, tempérage et moulage dans l'atelier Ivoryblue. Visites commentées le samedi matin.",
  alternates: { canonical: "/experience" },
};

const steps: ProcessStep[] = [
  {
    title: "Choisir la fève",
    figure: "3 origines en direct",
    text: "Nous goûtons les fèves sur place, fermentées et séchées par les producteurs, avant de les faire venir par sacs de soixante kilos.",
    image: "/images/photo/tablette-feves.jpg",
    alt: "Fèves de cacao et tablette de chocolat noir",
  },
  {
    title: "Torréfier",
    figure: "120 °C, 24 minutes",
    text: "Une torréfaction douce, ajustée à chaque origine, qui développe les arômes sans écraser l'acidité naturelle de la fève.",
    image: "/images/photo/copeaux.jpg",
    alt: "Éclats de chocolat noir",
  },
  {
    title: "Broyer et concher",
    figure: "72 heures",
    text: "Concassées puis broyées à la meule de granit, les fèves deviennent une pâte que l'on brasse trois jours pour l'affiner et l'arrondir.",
    image: "/images/photo/tablette-eclats.jpg",
    alt: "Tablette de chocolat brisée en morceaux",
  },
  {
    title: "Tempérer",
    figure: "45 °C, 27 °C, puis 31 °C",
    text: "Chauffé, refroidi puis réchauffé au degré près : c'est ce qui donne au chocolat sa brillance et sa cassure nette.",
    image: "/images/photo/tablettes-nuit.jpg",
    alt: "Tablettes de chocolat noir brillantes",
  },
  {
    title: "Mouler et enrober",
    figure: "0,8 mm de coque",
    text: "Les bonbons sont moulés, remplis et scellés à la main ; les truffes sont roulées puis passées deux fois dans le cacao.",
    image: "/images/photo/assortiment.jpg",
    alt: "Assortiment de bonbons et de truffes",
  },
  {
    title: "Mettre en écrin",
    figure: "Une pièce à la fois",
    text: "Chaque coffret est composé à la main, fermé d'un ruban de coton et accompagné de son livret de dégustation.",
    image: "/images/photo/coffret-ouvert.jpg",
    alt: "Coffret de bonbons ouvert",
  },
];

const visit = [
  { label: "Quand", value: "Le samedi, de 10 h à 11 h 30" },
  { label: "Groupe", value: "8 personnes au plus" },
  { label: "Dégustation", value: "6 chocolats commentés" },
  { label: "Tarif", value: "23 000 F CFA par personne" },
];

export default function ExperiencePage() {
  return (
    <PageTransition>
      <PageIntro
        kicker="Expérience"
        title="Suivre une fève jusqu'à l'écrin"
        lead="Six étapes, une dizaine de jours entre l'arrivée des fèves et le premier bonbon. Voici ce qui se passe derrière la vitrine."
        floater={{ src: "/images/cut/feve-2.webp", w: 437, h: 429 }}
      />

      <section aria-label="Les étapes de fabrication" className="container-x pb-24">
        <ProcessSteps steps={steps} />
      </section>

      <section aria-labelledby="visite-titre" className="on-dark grain relative overflow-hidden bg-ganache py-28 text-ivory md:py-40">
        <Parallax speed={-40} rotate={-24} className="pointer-events-none absolute -right-10 top-16 w-40 md:right-[8%] md:w-60">
          <Image src="/images/cut/coffret-signature.webp" alt="" width={1300} height={1283} className="float-shadow" />
        </Parallax>
        <div className="container-x relative">
          <p className="t-label text-gold-pale">Visites de l&apos;atelier</p>
          <RevealText id="visite-titre" className="t-display mt-5 max-w-[13ch]">
            Le samedi, l&apos;atelier est à vous.
          </RevealText>
          <p className="t-body mt-8 max-w-[48ch] text-ivory/70">
            Une heure et demie au milieu des tables de marbre : torréfaction, tempérage, moulage,
            puis une dégustation commentée. Vous repartez avec une tablette moulée devant vous.
          </p>
          <dl className="mt-14 grid max-w-4xl gap-x-10 gap-y-8 border-t border-ivory/15 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {visit.map((v) => (
              <div key={v.label}>
                <dt className="t-small text-ivory/55">{v.label}</dt>
                <dd className="mt-1 font-display text-xl">{v.value}</dd>
              </div>
            ))}
          </dl>
          <ButtonLink href="/contact?sujet=atelier" variant="light" className="mt-14">
            Demander une visite
          </ButtonLink>
        </div>
      </section>
    </PageTransition>
  );
}
