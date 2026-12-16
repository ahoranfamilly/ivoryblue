"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

interface ZoomRevealProps {
  children: ReactNode;
  className?: string;
  /** Zoom de départ de l'image. */
  from?: number;
}

/**
 * Cadre photo qui se dévoile (rideau qui s'ouvre) puis dézoome lentement
 * pendant le défilement : l'effet de « zoom progressif » des photographies.
 */
export function ZoomReveal({ children, className, from = 1.18 }: ZoomRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const inner = ref.current?.querySelector("[data-zoom]");
        gsap.fromTo(
          ref.current,
          { clipPath: "inset(14% 8% 14% 8%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "power2.out",
            scrollTrigger: { trigger: ref.current, start: "top 92%", end: "top 35%", scrub: 0.6 },
          },
        );
        if (inner) {
          gsap.fromTo(
            inner,
            { scale: from },
            {
              scale: 1,
              ease: "none",
              scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        }
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${className ?? ""}`}>
      <div data-zoom className="absolute inset-0 will-change-transform">
        {children}
      </div>
    </div>
  );
}
