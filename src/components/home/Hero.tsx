"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, type CSSProperties } from "react";
import { gsap, SplitText, useGSAP, MOTION_OK } from "@/lib/gsap";
import { ButtonLink, TextLink } from "@/components/ui/Button";

interface Floater {
  src: string;
  w: number;
  h: number;
  /** Position et taille, en % de la scène. */
  style: CSSProperties;
  /** Profondeur : 0 = au loin (lent, flou), 1 = au premier plan (rapide, net). */
  depth: number;
  blur?: number;
  drift: { dur: number; amp: number; r0: number; r1: number; delay: number };
  className?: string;
}

const floaters: Floater[] = [
  {
    src: "/images/cut/bonbon-or.webp",
    w: 474,
    h: 462,
    style: { right: "6%", top: "16%", width: "clamp(5.5rem, 11vw, 11rem)" },
    depth: 1,
    drift: { dur: 7.5, amp: -18, r0: -6, r1: 4, delay: 0 },
  },
  {
    src: "/images/cut/truffe-2.webp",
    w: 449,
    h: 426,
    style: { left: "44%", bottom: "9%", width: "clamp(4.5rem, 8vw, 8rem)" },
    depth: 0.85,
    drift: { dur: 8.5, amp: -12, r0: 4, r1: -6, delay: -2 },
  },
  {
    src: "/images/cut/filigrane-noir.webp",
    w: 456,
    h: 478,
    style: { right: "2%", bottom: "14%", width: "clamp(4rem, 7vw, 7rem)" },
    depth: 0.6,
    drift: { dur: 9, amp: -16, r0: 14, r1: 20, delay: -4 },
  },
  {
    src: "/images/cut/feve-2.webp",
    w: 437,
    h: 429,
    style: { left: "50%", top: "13%", width: "clamp(3rem, 4.5vw, 4.5rem)" },
    depth: 0.25,
    blur: 2.5,
    drift: { dur: 10, amp: -10, r0: -18, r1: -10, delay: -1 },
  },
  {
    src: "/images/cut/truffe-3.webp",
    w: 431,
    h: 444,
    style: { right: "30%", top: "6%", width: "clamp(2.5rem, 3.6vw, 3.6rem)" },
    depth: 0.15,
    blur: 4,
    drift: { dur: 11, amp: -8, r0: 0, r1: 8, delay: -5 },
    className: "hidden md:block",
  },
];

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_OK, () => {
        const q = gsap.utils.selector(root);
        // Les éléments étaient masqués en CSS pour éviter un flash avant l'hydratation ;
        // GSAP reprend la main avant le premier affichage.
        root.current?.classList.remove("hero-pending");

        // 1. Séquence d'ouverture, orchestrée une seule fois.
        const split = SplitText.create(q("[data-hero-title]"), { type: "lines", mask: "lines" });
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(q("[data-halo]"), { scale: 0.6, autoAlpha: 0, duration: 2.2 }, 0)
          .from(q("[data-ring]"), { scale: 0.85, rotate: -40, autoAlpha: 0, duration: 2.4 }, 0.1)
          .from(
            q("[data-hero-product]"),
            { yPercent: 18, rotate: 6, scale: 0.9, autoAlpha: 0, filter: "blur(14px)", duration: 2.1 },
            0.15,
          )
          .from(split.lines, { yPercent: 115, duration: 1.5, stagger: 0.12 }, 0.35)
          .from(
            q("[data-floater]"),
            { scale: 0.4, autoAlpha: 0, y: 60, duration: 1.8, stagger: 0.09, ease: "back.out(1.4)" },
            0.7,
          )
          .from(q("[data-hero-fade]"), { autoAlpha: 0, y: 24, duration: 1.2, stagger: 0.1 }, 1.05);

        // 2. Au défilement : chaque plan se déplace à sa propre vitesse.
        const scroll = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.8 },
        });
        scroll
          .to(q("[data-hero-stage]"), { yPercent: 22, rotate: -7, scale: 0.92 }, 0)
          .to(q("[data-hero-copy]"), { yPercent: -18, autoAlpha: 0.15 }, 0);
        q("[data-floater-scroll]").forEach((el) => {
          const depth = Number((el as HTMLElement).dataset.depth ?? 0.5);
          scroll.to(el, { y: -260 * depth - 40, rotate: 25 * (depth - 0.5) }, 0);
        });

        return () => split.revert();
      });

      // 3. Le pointeur déplace légèrement les plans (écrans avec souris uniquement).
      mm.add(`${MOTION_OK} and (pointer: fine)`, () => {
        const layers = gsap.utils.toArray<HTMLElement>("[data-mouse]", root.current);
        const movers = layers.map((el) => {
          const depth = Number(el.dataset.mouse ?? 0.5);
          return {
            depth,
            x: gsap.quickTo(el, "x", { duration: 1.4, ease: "power3.out" }),
            y: gsap.quickTo(el, "y", { duration: 1.4, ease: "power3.out" }),
          };
        });
        const onMove = (e: PointerEvent) => {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = e.clientY / window.innerHeight - 0.5;
          movers.forEach((m) => {
            m.x(nx * 60 * m.depth);
            m.y(ny * 40 * m.depth);
          });
        };
        window.addEventListener("pointermove", onMove);
        return () => window.removeEventListener("pointermove", onMove);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-titre"
      className="hero-pending grain relative isolate flex min-h-[max(100svh,44rem)] flex-col overflow-hidden pt-[var(--header-h)]"
    >
      {/* Lumière d'atelier : un halo chaud derrière le produit */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_68%_45%,#fffaf0_0%,transparent_60%),linear-gradient(180deg,var(--color-ivory),var(--color-cream)_70%,var(--color-ivory))]"
      />

      <div className="container-x relative grid flex-1 grid-rows-[auto_1fr] items-center lg:grid-cols-12 lg:grid-rows-1">
        {/* Texte */}
        <div data-hero-copy className="relative z-10 pt-10 lg:col-span-6 lg:pt-0">
          <p data-hero-fade className="t-label text-gold-ink">
            Maison de chocolat, Abidjan
          </p>
          <h1
            id="hero-titre"
            data-hero-title
            className="t-hero mt-6 max-w-[11ch] text-ganache"
          >
            <span className="block">De la fève</span>
            <span className="block">à l&apos;écrin.</span>
          </h1>
          <p data-hero-fade className="t-body mt-8 max-w-[38ch] text-cacao-soft">
            Tablettes de grand cru, bonbons et truffes façonnés à la main dans notre atelier
            d&apos;Abidjan. Des fèves choisies à la source, et le temps qu&apos;il faut.
          </p>
          <div data-hero-fade className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <ButtonLink href="/boutique">Découvrir la boutique</ButtonLink>
            <TextLink href="/notre-histoire">Notre histoire</TextLink>
          </div>
        </div>

        {/* Scène produit */}
        <div className="relative h-[58svh] min-h-[22rem] lg:col-span-6 lg:h-full">
          <div data-hero-stage className="absolute inset-0">
            <div data-mouse="0.25" className="absolute inset-0">
              <div
                data-halo
                aria-hidden
                className="absolute left-1/2 top-1/2 aspect-square w-[min(92%,38rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle_at_40%_35%,#fbf6ec,#e9dcc5_70%)]"
              />
              <svg
                data-ring
                aria-hidden
                viewBox="0 0 100 100"
                className="absolute left-1/2 top-1/2 w-[min(104%,43rem)] -translate-x-1/2 -translate-y-1/2 text-gold"
              >
                <circle cx="50" cy="50" r="49.6" fill="none" stroke="currentColor" strokeWidth="0.12" />
                <circle cx="50" cy="0.4" r="0.6" fill="currentColor" />
              </svg>
            </div>
            <div data-mouse="0.55" className="absolute inset-0 grid place-items-center">
              <Link
                href="/boutique/madagascar-72"
                data-hero-product
                className="relative block h-[86%] w-[min(70%,28rem)] -rotate-[9deg]"
                aria-label="Madagascar 72 %, tablette de grand cru"
              >
                <span className="drift absolute inset-0" style={{ "--dur": "8s", "--amp": "-16px", "--r0": "0deg", "--r1": "1.5deg" } as CSSProperties}>
                  <Image
                    src="/images/cut/tablette-noire.webp"
                    alt="Tablettes de chocolat noir Madagascar 72 %, empilées"
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(min-width: 1024px) 30vw, 70vw"
                    className="object-contain"
                    style={{ filter: "contrast(1.08) saturate(1.12) drop-shadow(0 40px 40px rgb(58 36 24 / 0.22)) drop-shadow(0 10px 12px rgb(58 36 24 / 0.14))" }}
                  />
                </span>
              </Link>
            </div>
          </div>

          {floaters.map((f) => (
            <div
              key={f.src}
              data-floater-scroll
              data-depth={f.depth}
              className={`pointer-events-none absolute ${f.className ?? ""}`}
              style={{ ...f.style, zIndex: Math.round(f.depth * 10) }}
            >
              <div data-mouse={f.depth}>
                <div data-floater>
                  <div
                    className="drift"
                    style={
                      {
                        "--dur": `${f.drift.dur}s`,
                        "--amp": `${f.drift.amp}px`,
                        "--r0": `${f.drift.r0}deg`,
                        "--r1": `${f.drift.r1}deg`,
                        "--delay": `${f.drift.delay}s`,
                      } as CSSProperties
                    }
                  >
                    <Image
                      src={f.src}
                      alt=""
                      width={f.w}
                      height={f.h}
                      sizes="12vw"
                      className="h-auto w-full float-shadow-sm"
                      style={f.blur ? { filter: `blur(${f.blur}px)` } : undefined}
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bas de scène : produit présenté et invitation à défiler */}
      <div className="container-x relative z-10 flex items-end justify-between pb-8">
        <Link data-hero-fade href="/boutique/madagascar-72" className="group hidden sm:block">
          <span className="t-small block text-cacao-soft">Présentée ici</span>
          <span className="t-label link-draw">Madagascar 72 %, tablette de 85 g</span>
        </Link>
        <div data-hero-fade className="flex items-center gap-4 t-small text-cacao-soft" aria-hidden>
          <span>Faire défiler</span>
          <span className="relative block h-10 w-px overflow-hidden bg-cacao/15">
            <span className="scroll-cue absolute inset-0 bg-cacao" />
          </span>
        </div>
      </div>
    </section>
  );
}
