import Image from "next/image";
import type { ReactNode } from "react";
import { RevealText } from "@/components/motion/RevealText";
import { Parallax } from "@/components/motion/Parallax";

interface PageIntroProps {
  kicker?: string;
  title: string;
  lead?: ReactNode;
  /** Un chocolat détouré qui flotte dans la marge droite. */
  floater?: { src: string; w: number; h: number };
  children?: ReactNode;
}

/** En-tête commun des pages intérieures : un titre en grand, une phrase, un objet qui flotte. */
export function PageIntro({ kicker, title, lead, floater, children }: PageIntroProps) {
  return (
    <header className="relative overflow-hidden pb-16 pt-[calc(var(--header-h)+4rem)] md:pb-24 md:pt-[calc(var(--header-h)+7rem)]">
      <div className="container-x relative z-10">
        {kicker && <p className="t-label text-gold-ink">{kicker}</p>}
        <RevealText as="h1" immediate className="t-display mt-5 max-w-[16ch] text-ganache">
          {title}
        </RevealText>
        {lead && <div className="t-body mt-8 max-w-[52ch] text-cacao-soft">{lead}</div>}
        {children}
      </div>
      {floater && (
        <Parallax
          speed={-40}
          rotate={20}
          className="pointer-events-none absolute right-[4%] top-[calc(var(--header-h)+2rem)] hidden w-32 opacity-90 sm:block md:right-[10%] md:w-48"
        >
          <div className="drift" style={{ ["--dur" as string]: "8s", ["--amp" as string]: "-14px" }}>
            <Image src={floater.src} alt="" width={floater.w} height={floater.h} preload className="float-shadow" />
          </div>
        </Parallax>
      )}
    </header>
  );
}
