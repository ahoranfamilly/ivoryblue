"use client";

import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

export interface TimelineEntry {
  year: string;
  title: string;
  text: string;
}

/** Frise chronologique : le fil se trace au défilement et chaque date s'allume à son passage. */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const root = useRef<HTMLOListElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-thread]",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 70%", end: "bottom 60%", scrub: true },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-entry]").forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0.25 },
            {
              opacity: 1,
              duration: 0.6,
              scrollTrigger: { trigger: el, start: "top 65%", end: "bottom 35%", toggleActions: "play reverse play reverse" },
            },
          );
          gsap.from(el.querySelector("[data-dot]"), {
            scale: 0,
            duration: 0.6,
            ease: "back.out(3)",
            scrollTrigger: { trigger: el, start: "top 65%" },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <ol ref={root} className="relative">
      <span aria-hidden className="absolute bottom-0 left-[0.3rem] top-0 w-px bg-cacao/10 md:left-[calc(33.333%-0.5px)]" />
      <span aria-hidden data-thread className="absolute bottom-0 left-[0.3rem] top-0 w-px origin-top bg-gold md:left-[calc(33.333%-0.5px)]" />
      {entries.map((e) => (
        <li key={e.year} data-entry className="relative grid gap-3 pb-20 pl-10 md:grid-cols-3 md:gap-0 md:pl-0">
          <span
            aria-hidden
            data-dot
            className="absolute left-0 top-3 h-2.5 w-2.5 rounded-full bg-gold md:left-[calc(33.333%-0.3125rem)]"
          />
          <p className="font-display text-[clamp(2.6rem,5vw,4.5rem)] leading-none text-ganache t-num md:pr-14 md:text-right">
            {e.year}
          </p>
          <div className="md:pl-14">
            <h3 className="t-h3">{e.title}</h3>
            <p className="t-body mt-3 max-w-[48ch] text-cacao-soft">{e.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
