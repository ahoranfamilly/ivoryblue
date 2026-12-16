"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { finishIntro, introAlreadyPlayed } from "@/lib/intro";
import { useUI } from "@/store/ui";

const SLOGAN = "L’excellence prend forme.";

/**
 * Ouverture de l'accueil, avec les images de la plantation Ivoryblue :
 * la cabosse sur l'arbre, puis dans les mains, ouverte, ses fèves fraîches,
 * les fèves séchées (public/videos/intro-cacao.mp4, 6 s, sans son).
 * Le film apparaît dans une fenêtre en forme de cabosse, puis laisse place
 * aux tablettes et au slogan. Une fois par chargement de page ; jamais avec
 * les animations réduites.
 */
export function IntroOverlay() {
  const [active, setActive] = useState(() => !introAlreadyPlayed());
  const root = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const outline = useRef<SVGEllipseElement>(null);
  const tablet = useRef<HTMLDivElement>(null);
  const skipRef = useRef<() => void>(() => {});
  const setIntro = useUI((s) => s.setIntro);

  useEffect(() => {
    if (!active) {
      finishIntro();
      return;
    }
    const el = root.current!;
    const v = video.current!;
    el.classList.add("intro-live");

    let tl: gsap.core.Timeline | null = null;
    let leaving = false;
    let closed = false;

    const close = () => {
      if (closed) return;
      closed = true;
      tl?.kill();
      v.pause();
      setIntro(false);
      setActive(false);
    };

    // Sortie : le site apparaît pendant que l'introduction s'efface.
    const leave = (fast = false) => {
      if (leaving) return;
      leaving = true;
      finishIntro();
      setIntro(false);
      el.style.pointerEvents = "none";
      gsap.to(el, {
        autoAlpha: 0,
        duration: fast ? 0.6 : 1.1,
        ease: "power2.inOut",
        onComplete: close,
      });
    };
    skipRef.current = () => leave(true);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finishIntro();
      close();
      return;
    }

    setIntro(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && leave(true);
    window.addEventListener("keydown", onKey);

    // Le film doit être prêt ; sinon on n'impose pas l'attente.
    const giveUp = window.setTimeout(() => leave(true), 4000);

    const start = () => {
      if (tl || leaving) return;
      window.clearTimeout(giveUp);
      const chars = el.querySelectorAll<HTMLElement>("[data-char]");
      tl = gsap.timeline();
      tl.fromTo(
        outline.current,
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" },
        0,
      )
        .fromTo(
          windowRef.current,
          { clipPath: "ellipse(0% 0% at 50% 50%)" },
          {
            clipPath: "ellipse(50% 50% at 50% 50%)",
            duration: 1.3,
            ease: "expo.out",
          },
          0.1,
        )
        .fromTo(
          v,
          { scale: 1.16 },
          { scale: 1, duration: 6.4, ease: "none" },
          0,
        )
        // Le film s'efface, les tablettes prennent sa place.
        .to(
          windowRef.current,
          { autoAlpha: 0, scale: 0.94, duration: 0.9, ease: "power2.in" },
          5.45,
        )
        .fromTo(
          tablet.current,
          { autoAlpha: 0, scale: 0.82, y: 40, filter: "blur(16px)" },
          {
            autoAlpha: 1,
            scale: 1,
            y: 0,
            filter: "blur(0px)",
            duration: 1.4,
            ease: "expo.out",
          },
          5.75,
        )
        .fromTo(
          chars,
          { autoAlpha: 0, yPercent: 35, filter: "blur(10px)" },
          {
            autoAlpha: 1,
            yPercent: 0,
            filter: "blur(0px)",
            duration: 1.2,
            stagger: 0.035,
            ease: "power3.out",
          },
          6.15,
        )
        .call(() => leave(), undefined, 7.9);
    };

    v.muted = true;
    v.addEventListener("playing", start, { once: true });
    // Lecture automatique refusée (mode économie d'énergie, par exemple) :
    // la séquence se joue quand même, sur la première image du film.
    v.play().catch(start);

    return () => {
      window.clearTimeout(giveUp);
      window.removeEventListener("keydown", onKey);
      v.removeEventListener("playing", start);
      finishIntro();
      closed = true;
      tl?.kill();
      setIntro(false);
    };
  }, [active, setIntro]);

  if (!active) return null;

  const words = SLOGAN.split(" ");
  return (
    <div
      ref={root}
      className="intro fixed inset-0 z-[90] overflow-hidden bg-[radial-gradient(80%_70%_at_50%_42%,#fdfaf3_0%,#f6f1e7_55%,#ece3d2_100%)]"
    >
      {/* Scène : la fenêtre en forme de cabosse, au-dessus du slogan */}
      <div className="absolute inset-x-0 bottom-[22svh] top-[6svh] grid place-items-center">
        <div
          className="relative aspect-[720/980]"
          style={{ width: "min(80vw, 49svh)" }}
        >
          <svg
            aria-hidden
            viewBox="0 0 100 136"
            className="absolute -inset-[5%] h-[110%] w-[110%] overflow-visible text-gold"
          >
            <ellipse
              ref={outline}
              cx="50"
              cy="68"
              rx="49.6"
              ry="67.6"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.25"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div
            ref={windowRef}
            className="absolute inset-0 overflow-hidden bg-cacao"
            style={{ clipPath: "ellipse(0% 0% at 50% 50%)" }}
          >
            <video
              ref={video}
              className="h-full w-full object-cover"
              src="/videos/intro-cacao.mp4"
              poster="/images/photo/intro-cacao-poster.jpg"
              muted
              playsInline
              preload="auto"
              aria-hidden
            />
          </div>

          {/* Le centrage est porté par le parent : GSAP anime seul le transform de la tablette. */}
          <div className="pointer-events-none absolute inset-0 grid place-items-center">
            <div ref={tablet} className="w-[118%] shrink-0 opacity-0">
              <Image
                src="/images/cut/tablettes-ivoryblue.webp"
                alt=""
                width={1440}
                height={1712}
                sizes="(min-width: 768px) 40vw, 90vw"
                className="h-auto w-full"
                loading="eager"
                style={{
                  filter:
                    "drop-shadow(0 40px 40px rgb(58 36 24 / 0.25)) drop-shadow(0 10px 12px rgb(58 36 24 / 0.16))",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <p
        aria-label={SLOGAN}
        className="t-display absolute inset-x-0 bottom-[7%] px-[var(--gutter)] text-center text-ganache"
      >
        {words.map((w, wi) => (
          <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
            {Array.from(w).map((c, ci) => (
              <span key={ci} data-char className="inline-block opacity-0">
                {c}
              </span>
            ))}
            {wi < words.length - 1 && (
              <span className="inline-block">&nbsp;</span>
            )}
          </span>
        ))}
      </p>

      <button
        type="button"
        onClick={() => skipRef.current()}
        className="t-small absolute bottom-5 right-[var(--gutter)] text-cacao-soft transition-colors hover:text-cacao"
      >
        Passer l’introduction
      </button>
    </div>
  );
}
