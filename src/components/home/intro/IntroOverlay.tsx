"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { finishIntro, introAlreadyPlayed } from "@/lib/intro";
import { useUI } from "@/store/ui";
import type { IntroScene } from "./scene";

const SLOGAN = "L’excellence prend forme.";

/**
 * Ouverture de l'accueil : plein écran au-dessus du site, une fois par chargement.
 * La scène 3D est chargée à part (import dynamique) pour ne pas alourdir la page.
 * Sans WebGL, avec les animations réduites ou si la 3D tarde, le site s'affiche
 * directement.
 */
export function IntroOverlay() {
  const [active, setActive] = useState(() => !introAlreadyPlayed());
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const skipRef = useRef<() => void>(() => {});
  const setIntro = useUI((s) => s.setIntro);

  useEffect(() => {
    if (!active) {
      finishIntro();
      return;
    }
    const el = root.current!;
    el.classList.add("intro-live");

    let scene: IntroScene | null = null;
    let leaving = false;
    let disposed = false;

    const close = () => {
      if (disposed) return;
      disposed = true;
      scene?.dispose();
      scene = null;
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
      gsap.to(stage.current, { scale: 1.06, duration: fast ? 0.6 : 1.2, ease: "power2.in" });
      gsap.to(el, { autoAlpha: 0, duration: fast ? 0.6 : 1.1, ease: "power2.inOut", onComplete: close });
    };
    skipRef.current = () => leave(true);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !hasWebGL()) {
      finishIntro();
      close();
      return;
    }

    setIntro(true);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && leave(true);
    window.addEventListener("keydown", onKey);
    // Si la 3D n'est pas prête à temps, on n'impose pas l'attente.
    const giveUp = window.setTimeout(() => leave(true), 4500);

    import("./scene")
      .then(({ createIntroScene }) => {
        if (leaving || disposed) return;
        scene = createIntroScene(canvas.current!);
        window.clearTimeout(giveUp);
        const tl = scene.timeline;
        const chars = el.querySelectorAll<HTMLElement>("[data-char]");
        tl.fromTo(stage.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9, ease: "power1.out" }, 0)
          .fromTo(
            chars,
            { autoAlpha: 0, yPercent: 35, filter: "blur(10px)" },
            { autoAlpha: 1, yPercent: 0, filter: "blur(0px)", duration: 1.2, stagger: 0.035, ease: "power3.out" },
            scene.marks.slogan,
          )
          .call(() => leave(), undefined, scene.marks.end + 0.6);
        tl.play(0);
      })
      .catch(() => leave(true));

    return () => {
      window.clearTimeout(giveUp);
      window.removeEventListener("keydown", onKey);
      finishIntro();
      disposed = true;
      scene?.dispose();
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
      <div ref={stage} className="absolute inset-0 opacity-0">
        <canvas ref={canvas} aria-hidden className="block h-full w-full" />
      </div>

      <p
        aria-label={SLOGAN}
        className="t-display absolute inset-x-0 bottom-[9%] px-[var(--gutter)] text-center text-ganache sm:bottom-[8%]"
      >
        {words.map((w, wi) => (
          <span key={wi} aria-hidden className="inline-block whitespace-nowrap">
            {Array.from(w).map((c, ci) => (
              <span key={ci} data-char className="inline-block opacity-0">
                {c}
              </span>
            ))}
            {wi < words.length - 1 && <span className="inline-block">&nbsp;</span>}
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

function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}
