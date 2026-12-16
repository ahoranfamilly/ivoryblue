"use client";

import { useRef, type ReactNode, type CSSProperties } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

interface ParallaxProps {
  children: ReactNode;
  /** Amplitude du déplacement, en pourcentage de la hauteur de l'élément. Négatif = monte plus vite. */
  speed?: number;
  rotate?: number;
  className?: string;
  style?: CSSProperties;
}

/** Déplace son contenu à une vitesse différente du défilement, pour créer de la profondeur. */
export function Parallax({ children, speed = -15, rotate = 0, className, style }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ref.current,
          { yPercent: -speed / 2, rotate: -rotate / 2 },
          {
            yPercent: speed / 2,
            rotate: rotate / 2,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className} style={{ willChange: "transform", ...style }}>
      {children}
    </div>
  );
}
