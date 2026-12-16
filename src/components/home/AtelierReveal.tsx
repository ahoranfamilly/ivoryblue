"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Une photographie qui part d'un petit cadre et s'ouvre jusqu'à remplir
 * l'écran, en dézoomant lentement : l'entrée dans l'atelier.
 */
export function AtelierReveal() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: q("[data-stage]")[0],
            start: "top top",
            end: "+=140%",
            pin: true,
            scrub: 0.8,
          },
        });
        tl.fromTo(
          q("[data-frame]"),
          { clipPath: "inset(24% 33% 24% 33% round 1.5rem)" },
          { clipPath: "inset(0% 0% 0% 0% round 0rem)", duration: 1 },
        )
          .fromTo(q("[data-photo]"), { scale: 1.45 }, { scale: 1.05, duration: 1 }, 0)
          .fromTo(q("[data-side='l']"), { xPercent: 0 }, { xPercent: -60, autoAlpha: 0, duration: 0.6 }, 0)
          .fromTo(q("[data-side='r']"), { xPercent: 0 }, { xPercent: 60, autoAlpha: 0, duration: 0.6 }, 0)
          .from(q("[data-copy]"), { autoAlpha: 0, y: 40, duration: 0.35 }, 0.7);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="atelier-titre" className="relative">
      <div data-stage className="relative h-svh overflow-hidden">
        <div aria-hidden className="absolute inset-0 hidden items-center justify-between px-[var(--gutter)] font-display text-[clamp(2.5rem,5.6vw,6.2rem)] leading-none text-ganache md:flex">
          <span data-side="l">L&apos;atelier</span>
          <span data-side="r">d&apos;Abidjan</span>
        </div>
        <div data-frame className="on-dark absolute inset-0 overflow-hidden">
          <div data-photo className="absolute inset-0">
            <Image
              src="/images/photo/tablettes-nuit.jpg"
              alt="Tablettes de chocolat noir empilées dans la pénombre de l'atelier"
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ganache/80 via-ganache/20 to-transparent" />
          <div data-copy className="absolute inset-x-0 bottom-0 container-x pb-[10vh] text-ivory">
            <h2 id="atelier-titre" className="t-display max-w-[12ch]">
              Entrez dans l&apos;atelier.
            </h2>
            <p className="t-body mt-6 max-w-[40ch] text-ivory/75">
              Torréfaction, conchage, tempérage, moulage : suivez une fève de cacao jusqu&apos;à
              l&apos;écrin, et réservez une visite commentée.
            </p>
            <ButtonLink href="/experience" variant="light" className="mt-9">
              Découvrir l&apos;expérience
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
