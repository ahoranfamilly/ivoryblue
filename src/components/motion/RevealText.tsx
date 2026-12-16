"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";

interface RevealTextProps {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  /** Délai avant l'animation, en secondes. */
  delay?: number;
  /** Déclenche l'animation au chargement plutôt qu'au défilement. */
  immediate?: boolean;
  id?: string;
}

/**
 * Titre révélé ligne par ligne : chaque ligne glisse hors d'un masque.
 * Réservé aux titres principaux de section, pour ne pas multiplier les effets.
 */
export function RevealText({
  as: Tag = "h2",
  children,
  className,
  delay = 0,
  immediate = false,
  id,
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        let tween: gsap.core.Tween | undefined;
        const split = SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "line",
          autoSplit: true,
          onSplit(self) {
            tween?.kill();
            tween = gsap.from(self.lines, {
              yPercent: 110,
              duration: 1.25,
              ease: "expo.out",
              stagger: 0.09,
              delay,
              scrollTrigger: immediate
                ? undefined
                : { trigger: el, start: "top 88%", once: true },
            });
            return tween;
          },
        });
        gsap.set(el, { autoAlpha: 1 });
        return () => split.revert();
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
