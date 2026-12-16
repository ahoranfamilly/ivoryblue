"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";
import { Parallax } from "@/components/motion/Parallax";
import { TextLink } from "@/components/ui/Button";

const text =
  "Nous ne faisons qu'une chose : du chocolat. Nous choisissons nos fèves sur place, nous les torréfions nous-mêmes, et nous laissons à chaque recette le temps dont elle a besoin. Rien n'est pressé chez Ivoryblue, pas même la dégustation.";

/** Le texte s'éclaire mot à mot au rythme du défilement, comme on lit à voix basse. */
export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const split = SplitText.create("[data-manifesto]", { type: "words" });
        gsap.fromTo(
          split.words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: {
              trigger: "[data-manifesto]",
              start: "top 78%",
              end: "bottom 45%",
              scrub: true,
            },
          },
        );
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Notre manière de faire" className="relative overflow-hidden py-32 md:py-48">
      <Parallax speed={-60} rotate={30} className="pointer-events-none absolute -left-6 top-10 w-24 md:left-[3%] md:w-32">
        <Image src="/images/cut/truffe-1.webp" alt="" width={445} height={441} className="float-shadow-sm" />
      </Parallax>
      <Parallax speed={-120} rotate={-40} className="pointer-events-none absolute -right-4 bottom-16 w-20 md:right-[8%] md:w-28">
        <Image src="/images/cut/ganache-noire.webp" alt="" width={508} height={482} className="float-shadow-sm" style={{ filter: "blur(1.5px)" }} />
      </Parallax>

      <div className="container-x">
        <div className="mx-auto max-w-5xl">
          <p data-manifesto className="font-display text-[clamp(1.7rem,3.6vw,3.4rem)] leading-[1.22] tracking-[-0.01em] text-ganache">
            {text}
          </p>
          <div className="mt-12">
            <TextLink href="/notre-histoire">Lire notre histoire</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
