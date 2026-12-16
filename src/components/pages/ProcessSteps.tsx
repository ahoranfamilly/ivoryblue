"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

export interface ProcessStep {
  title: string;
  figure: string;
  text: string;
  image: string;
  alt: string;
}

/**
 * Les étapes de fabrication défilent à droite ; à gauche, une photographie
 * épinglée change à chaque étape, en fondu et léger zoom.
 */
export function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const triggers = gsap.utils.toArray<HTMLElement>("[data-process-step]").map((el, i) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        }),
      );
      return () => triggers.forEach((t) => t.kill());
    },
    { scope: root },
  );

  return (
    <div ref={root} className="grid gap-12 md:grid-cols-12">
      <div className="hidden md:col-span-6 md:block">
        <div className="sticky top-[calc(var(--header-h)+2rem)] aspect-[4/5] overflow-hidden">
          {steps.map((s, i) => (
            <div
              key={s.image}
              aria-hidden={i !== active}
              className={`absolute inset-0 transition-[opacity,transform] duration-[1.2s] ease-[var(--ease-silk)] ${
                i === active ? "scale-100 opacity-100" : "scale-110 opacity-0"
              }`}
            >
              <Image src={s.image} alt={s.alt} fill sizes="50vw" className="object-cover" />
            </div>
          ))}
          <div className="absolute bottom-6 left-6 flex gap-1.5" aria-hidden>
            {steps.map((s, i) => (
              <span
                key={s.title}
                className={`h-px transition-all duration-700 ${i === active ? "w-10 bg-ivory" : "w-4 bg-ivory/40"}`}
              />
            ))}
          </div>
        </div>
      </div>

      <ol className="md:col-span-5 md:col-start-8">
        {steps.map((s, i) => (
          <li
            key={s.title}
            data-process-step
            className={`flex min-h-[70vh] flex-col justify-center border-t border-cacao/15 py-14 transition-opacity duration-700 md:min-h-[85vh] ${
              i === active ? "md:opacity-100" : "md:opacity-35"
            }`}
          >
            <div className="relative mb-8 aspect-[4/3] overflow-hidden md:hidden">
              <Image src={s.image} alt={s.alt} fill sizes="100vw" className="object-cover" />
            </div>
            <p className="t-label text-gold-ink">
              Étape {i + 1} sur {steps.length}
            </p>
            <h3 className="t-h1 mt-4 text-ganache">{s.title}</h3>
            <p className="mt-5 font-display text-2xl text-gold-ink t-num">{s.figure}</p>
            <p className="t-body mt-5 max-w-[42ch] text-cacao-soft">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
