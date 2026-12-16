"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK, DESKTOP } from "@/lib/gsap";

const steps = [
  {
    title: "Le moulage",
    text: "Le chocolat, tempéré à 31 °C, est coulé dans le moule puis retourné. Il ne reste qu'une coque de huit dixièmes de millimètre.",
  },
  {
    title: "Le praliné",
    text: "Au fond de la coque, un praliné de noisettes du Piémont broyées à la meule, encore un peu granuleux.",
  },
  {
    title: "La ganache",
    text: "La crème infusée la veille est mariée au chocolat, puis coulée à 28 °C. Elle repose vingt-quatre heures avant d'être scellée.",
  },
  {
    title: "Le scellage et l'or",
    text: "Un fond de chocolat ferme le bonbon. Sur le dôme, quelques paillettes d'or 23 carats, posées au pinceau sec.",
  },
];

/**
 * Coupe d'un bonbon dessinée au trait, comme une planche de gravure.
 * Pendant que la section est épinglée, chaque couche se dessine
 * dans l'ordre de fabrication.
 */
export function Anatomy() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const q = gsap.utils.selector(root);

      mm.add(MOTION_OK, () => {
        // Transition cinématique : la section s'ouvre comme un rideau qui s'élargit.
        gsap.fromTo(
          q("[data-curtain]"),
          { clipPath: "inset(0% 5% 0% 5% round 2.5rem)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0rem)",
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "top top", scrub: true },
          },
        );
      });

      mm.add(`${MOTION_OK} and ${DESKTOP}`, () => {
        const strokes = q<SVGGeometryElement>("[data-stroke]");
        strokes.forEach((s) => {
          const len = s.getTotalLength();
          gsap.set(s, { strokeDasharray: len, strokeDashoffset: len });
        });

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: q("[data-pin]")[0],
            start: "top top",
            end: "+=320%",
            pin: true,
            scrub: 0.8,
          },
        });

        const stepEls = q("[data-step]");
        gsap.set(stepEls, { opacity: 0.35 });
        gsap.set(q("[data-label]"), { opacity: 0 });
        const label = (i: number, at: number) =>
          tl
            .to(q(`[data-stroke='leader-${i}']`), { strokeDashoffset: 0, duration: 0.5 }, at + 0.3)
            .to(q(`[data-label='${i}']`), { opacity: 1, duration: 0.3 }, at + 0.6);
        gsap.set(q("[data-layer]"), { opacity: 0 });
        gsap.set(q("[data-flake]"), { scale: 0, transformOrigin: "center" });

        // 1. Coque
        tl.to(stepEls[0], { opacity: 1, duration: 0.3 }, 0)
          .to(q("[data-stroke='shell']"), { strokeDashoffset: 0, duration: 1 }, 0)
          .to(q("[data-layer='shell']"), { opacity: 1, duration: 0.6 }, 0.5)
          // 2. Praliné
          .to(stepEls[0], { opacity: 0.35, duration: 0.3 }, 1.1)
          .to(stepEls[1], { opacity: 1, duration: 0.3 }, 1.1)
          .to(q("[data-layer='praline']"), { opacity: 1, duration: 0.8 }, 1.1)
          .to(q("[data-stroke='praline']"), { strokeDashoffset: 0, duration: 0.8 }, 1.1)
          // 3. Ganache
          .to(stepEls[1], { opacity: 0.35, duration: 0.3 }, 2.1)
          .to(stepEls[2], { opacity: 1, duration: 0.3 }, 2.1)
          .to(q("[data-layer='ganache']"), { opacity: 1, duration: 0.8 }, 2.1)
          .to(q("[data-stroke='ganache']"), { strokeDashoffset: 0, duration: 0.8 }, 2.1)
          // 4. Scellage et or
          .to(stepEls[2], { opacity: 0.35, duration: 0.3 }, 3.1)
          .to(stepEls[3], { opacity: 1, duration: 0.3 }, 3.1)
          .to(q("[data-stroke='base']"), { strokeDashoffset: 0, duration: 0.6 }, 3.1)
          .to(q("[data-flake]"), { scale: 1, duration: 0.5, stagger: 0.08, ease: "back.out(2)" }, 3.4)
          .to(q("[data-real]"), { rotate: 40, yPercent: -12, duration: 4 }, 0);
        [0, 1.1, 2.1, 3.1].forEach((at, i) => label(i, at));
        tl.to({}, { duration: 0.6 });
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-labelledby="anatomie-titre" className="relative bg-ivory">
      <div data-curtain className="on-dark grain bg-ganache text-ivory">
        <div data-pin className="container-x grid min-h-svh items-center gap-16 py-28 lg:grid-cols-12 lg:py-0">
          {/* Planche */}
          <div className="relative lg:col-span-7">
            <svg
              viewBox="0 0 400 360"
              role="img"
              aria-labelledby="anatomie-svg-titre"
              className="mx-auto w-full max-w-[38rem] overflow-visible"
            >
              <title id="anatomie-svg-titre">
                Coupe d&apos;un bonbon : coque de chocolat, praliné au fond, ganache au centre, paillettes d&apos;or sur le dôme
              </title>
              <defs>
                <pattern id="hachures" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
                  <line x1="0" y1="0" x2="0" y2="5" stroke="#d8bf93" strokeWidth="0.6" opacity="0.55" />
                </pattern>
                <pattern id="points" width="6" height="6" patternUnits="userSpaceOnUse">
                  <circle cx="1.5" cy="1.5" r="0.55" fill="#d8bf93" opacity="0.5" />
                  <circle cx="4.5" cy="4.5" r="0.4" fill="#d8bf93" opacity="0.35" />
                </pattern>
                <clipPath id="interieur">
                  <path d="M76 288 C78 172 138 110 200 110 C262 110 322 172 324 288 Z" />
                </clipPath>
              </defs>

              {/* Coque */}
              <path
                data-layer="shell"
                d="M60 300 C60 160 130 92 200 92 C270 92 340 160 340 300 Z"
                fill="#4a2e20"
              />
              {/* Intérieur : ganache puis praliné */}
              <g clipPath="url(#interieur)">
                <rect data-layer="ganache" x="60" y="100" width="280" height="150" fill="#2b1a11" />
                <rect data-layer="ganache" x="60" y="100" width="280" height="150" fill="url(#points)" />
                <rect data-layer="praline" x="60" y="236" width="280" height="60" fill="#6e4a2c" />
                <rect data-layer="praline" x="60" y="236" width="280" height="60" fill="url(#hachures)" />
              </g>

              <g fill="none" stroke="#d8bf93" strokeWidth="1" strokeLinecap="round">
                <path data-stroke="shell" d="M60 300 C60 160 130 92 200 92 C270 92 340 160 340 300" />
                <path data-stroke="shell" d="M76 288 C78 172 138 110 200 110 C262 110 322 172 324 288" opacity="0.7" />
                <path data-stroke="praline" d="M80 236 C150 232 250 240 320 236" strokeDasharray="2 3" />
                <path data-stroke="ganache" d="M112 170 C160 160 240 162 290 172" opacity="0.4" />
                <path data-stroke="base" d="M56 300 L344 300" strokeWidth="1.4" />
                <path data-stroke="base" d="M76 288 L324 288" opacity="0.5" />
                {/* Repères */}
                <path data-stroke="leader-0" d="M340 150 L372 128 L398 128" opacity="0.6" />
                <path data-stroke="leader-1" d="M300 262 L360 262 L398 262" opacity="0.6" />
                <path data-stroke="leader-2" d="M240 200 L320 200 L398 200" opacity="0.6" />
                <path data-stroke="leader-3" d="M214 94 L250 50 L300 50" opacity="0.6" />
              </g>

              {/* Paillettes d'or */}
              <g fill="#c9a061">
                <path data-flake d="M170 99 l6 -3 l3 4 l-5 3 z" />
                <path data-flake d="M196 92 l7 -2 l2 5 l-6 2 z" />
                <path data-flake d="M214 94 l5 -1 l1 4 l-5 1 z" />
                <path data-flake d="M232 101 l6 1 l-1 5 l-6 -2 z" />
                <path data-flake d="M152 108 l4 -2 l2 3 l-4 2 z" />
              </g>

              <g className="font-sans" fill="#efe4cf" fontSize="9" letterSpacing="0.6">
                <text data-label="0" x="398" y="122" textAnchor="end">Coque, 0,8 mm</text>
                <text data-label="2" x="398" y="194" textAnchor="end">Ganache</text>
                <text data-label="1" x="398" y="256" textAnchor="end">Praliné</text>
                <text data-label="3" x="300" y="44" textAnchor="end">Or 23 carats</text>
              </g>
            </svg>

            <Link
              href="/boutique/dome-feuille-or"
              data-real
              className="absolute -bottom-6 left-0 block w-24 md:w-32 lg:-bottom-10 lg:left-[4%]"
              aria-label="Voir le dôme à la feuille d'or"
            >
              <Image src="/images/cut/bonbon-or.webp" alt="" width={474} height={462} className="float-shadow" />
            </Link>
          </div>

          {/* Étapes */}
          <div className="lg:col-span-5">
            <p className="t-label text-gold-pale">Anatomie d&apos;un bonbon</p>
            <h2 id="anatomie-titre" className="t-h1 mt-5">
              Quatre gestes, deux jours de travail.
            </h2>
            <ol className="mt-12 space-y-8">
              {steps.map((s, i) => (
                <li key={s.title} data-step className="grid grid-cols-[2.5rem_1fr] gap-x-4">
                  <span className="font-display text-xl text-gold-pale t-num">{i + 1}</span>
                  <div>
                    <h3 className="t-h3">{s.title}</h3>
                    <p className="t-small mt-2 max-w-[42ch] text-ivory/70">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
