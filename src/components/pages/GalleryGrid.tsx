"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { GalleryImage } from "@/data/gallery";
import { Parallax } from "@/components/motion/Parallax";
import { useDialog } from "@/lib/useDialog";
import { IconArrow, IconClose } from "@/components/ui/Icons";
import { getLenis } from "@/components/motion/SmoothScroll";

const speeds = [8, -14, 4];

/**
 * Mur d'images en trois colonnes qui glissent à des vitesses différentes.
 * Un clic ouvre la photographie en plein écran (flèches du clavier pour naviguer).
 */
export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const close = useCallback(() => setOpen(null), []);
  const ref = useDialog<HTMLDivElement>(open !== null, close);

  const columns = [0, 1, 2].map((c) => images.map((img, i) => ({ img, i })).filter((_, i) => i % 3 === c));

  useEffect(() => {
    const lenis = getLenis();
    if (open !== null) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open !== null ? "hidden" : "";
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % images.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + images.length) % images.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, images.length]);

  const current = open !== null ? images[open] : null;

  return (
    <>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
        {columns.map((col, ci) => (
          <Parallax key={ci} speed={speeds[ci]} className={ci === 1 ? "md:mt-32" : ci === 2 ? "md:mt-12" : ""}>
            <ul className="space-y-4 md:space-y-6">
              {col.map(({ img, i }) => (
                <li key={img.src}>
                  <button
                    type="button"
                    onClick={() => setOpen(i)}
                    className="group relative block w-full overflow-hidden text-left"
                  >
                    <motion.div layoutId={`galerie-${i}`} className="overflow-hidden">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        sizes="(min-width: 768px) 32vw, 48vw"
                        className="h-auto w-full transition-transform duration-[1.6s] ease-[var(--ease-silk)] group-hover:scale-[1.06]"
                      />
                    </motion.div>
                    <span className="t-small absolute bottom-0 left-0 translate-y-full bg-ivory px-4 py-2 transition-transform duration-700 ease-[var(--ease-silk)] group-hover:translate-y-0 group-focus-visible:translate-y-0">
                      {img.caption}
                    </span>
                    <span className="sr-only">Agrandir la photographie</span>
                  </button>
                </li>
              ))}
            </ul>
          </Parallax>
        ))}
      </div>

      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            className="on-dark fixed inset-0 z-[70] flex flex-col bg-ganache/95 text-ivory backdrop-blur"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="container-x flex h-[var(--header-h)] items-center justify-between">
              <p className="t-small text-ivory/70 t-num">
                {open + 1} / {images.length}
              </p>
              <button
                type="button"
                onClick={close}
                className="grid h-11 w-11 place-items-center transition-transform duration-500 hover:rotate-90"
              >
                <IconClose />
                <span className="sr-only">Fermer</span>
              </button>
            </div>
            <div className="relative flex-1" onClick={close}>
              <motion.div
                layoutId={`galerie-${open}`}
                className="absolute inset-x-[var(--gutter)] inset-y-2"
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
              </motion.div>
            </div>
            <div className="container-x flex items-center justify-between py-6">
              <button
                type="button"
                onClick={() => setOpen((open - 1 + images.length) % images.length)}
                className="grid h-11 w-11 place-items-center"
              >
                <IconArrow className="rotate-180" />
                <span className="sr-only">Photographie précédente</span>
              </button>
              <p className="t-lead text-center">{current.caption}</p>
              <button
                type="button"
                onClick={() => setOpen((open + 1) % images.length)}
                className="grid h-11 w-11 place-items-center"
              >
                <IconArrow />
                <span className="sr-only">Photographie suivante</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
