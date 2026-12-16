"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { Collection } from "@/lib/commerce/types";
import { gsap, useGSAP, MOTION_OK, DESKTOP } from "@/lib/gsap";
import { IconArrow } from "@/components/ui/Icons";

const tones = ["#ede4d3", "#e6dac4", "#efe7d9", "#e3d5bd"];

/**
 * Les collections défilent à l'horizontale pendant que la section reste épinglée.
 * Sur mobile, ou si les animations sont réduites, c'est un simple carrousel à glisser.
 */
export function CollectionsRail({ collections }: { collections: Collection[] }) {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and ${DESKTOP}`, () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        const move = gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
        gsap.utils.toArray<HTMLElement>("[data-rail-img]", el).forEach((img, i) => {
          gsap.fromTo(
            img,
            { xPercent: 22, rotate: i % 2 ? 14 : -14, scale: 0.86 },
            {
              xPercent: -22,
              rotate: i % 2 ? -6 : 6,
              scale: 1,
              ease: "none",
              scrollTrigger: {
                trigger: img.closest("[data-panel]"),
                containerAnimation: move,
                start: "left right",
                end: "right left",
                scrub: true,
              },
            },
          );
        });
        gsap.to("[data-rail-progress]", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: true,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="collections-titre"
      className="relative overflow-hidden bg-cream lg:h-svh"
    >
      <div
        ref={track}
        className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto lg:snap-none lg:overflow-visible"
      >
        <div className="flex w-[85vw] shrink-0 snap-start flex-col justify-center px-[var(--gutter)] py-24 sm:w-[60vw] lg:w-[38vw] lg:py-0">
          <h2 id="collections-titre" className="t-display text-ganache">
            Nos collections
          </h2>
          <p className="t-body mt-8 max-w-[30ch] text-cacao-soft">
            Des tablettes noires, des tablettes au lait de cajou et des cafés pure origine : trois
            façons de goûter la Côte d&apos;Ivoire.
          </p>
          <p className="t-small mt-10 hidden items-center gap-3 text-cacao-soft lg:flex" aria-hidden>
            Continuez à défiler <IconArrow width={16} height={16} />
          </p>
        </div>

        {collections.map((c, i) => (
          <Link
            key={c.slug}
            href={`/collections/${c.slug}`}
            data-panel
            className="group relative flex w-[85vw] shrink-0 snap-start flex-col justify-end overflow-hidden px-[var(--gutter)] pb-14 pt-10 sm:w-[60vw] lg:w-[46vw] lg:pb-[12vh]"
            style={{ backgroundColor: tones[i % tones.length] }}
          >
            <div className="relative mx-auto mb-10 aspect-square w-[78%] max-w-[30rem] lg:absolute lg:inset-x-0 lg:top-[10vh] lg:mb-0 lg:w-[62%]">
              <div data-rail-img className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-silk)] group-hover:scale-105">
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 28vw, 70vw"
                  className="object-contain float-shadow"
                />
              </div>
            </div>
            <div className="relative">
              <p className="t-label text-gold-ink">{c.short}</p>
              <h3 className="t-h1 mt-3 text-ganache">{c.name}</h3>
              <p className="t-small mt-4 max-w-[38ch] text-cacao-soft">{c.description}</p>
              <span className="t-label mt-7 inline-flex items-center gap-3">
                <span className="link-draw group-hover:bg-[length:100%_1px]">Voir la collection</span>
                <IconArrow width={16} height={16} className="transition-transform duration-500 group-hover:translate-x-1.5" />
              </span>
            </div>
            <div aria-hidden className="absolute inset-y-0 left-0 w-px bg-cacao/10" />
          </Link>
        ))}
      </div>

      <div aria-hidden className="absolute inset-x-[var(--gutter)] bottom-8 hidden h-px bg-cacao/10 lg:block">
        <div data-rail-progress className="h-px origin-left scale-x-0 bg-cacao" />
      </div>
    </section>
  );
}
