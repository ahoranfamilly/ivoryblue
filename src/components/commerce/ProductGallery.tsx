"use client";

import Image from "next/image";
import { useRef, useState, ViewTransition } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Product } from "@/lib/commerce/types";

/**
 * Grande scène produit : le chocolat détouré flotte et s'incline doucement
 * sous le pointeur. Les vignettes ouvrent les photographies d'ambiance.
 */
export function ProductGallery({ product }: { product: Product }) {
  const [index, setIndex] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const media = [product.image, ...product.gallery];

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !stage.current || !tilt.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = stage.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    tilt.current.style.transform = `perspective(1200px) rotateY(${x * 14}deg) rotateX(${-y * 12}deg) translate3d(${x * 16}px, ${y * 12}px, 0)`;
  };
  const onLeave = () => {
    if (tilt.current) tilt.current.style.transform = "";
  };

  return (
    <div className="lg:sticky lg:top-[calc(var(--header-h)+1rem)]">
      <div
        ref={stage}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="grain relative aspect-[4/5] overflow-hidden bg-cream sm:aspect-square"
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(55%_45%_at_50%_45%,#fffaf0,transparent_70%)]"
        />
        <AnimatePresence mode="wait" initial={false}>
          {index === 0 ? (
            <motion.div
              key="cut"
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                aria-hidden
                className="absolute bottom-[11%] left-1/2 h-8 w-[42%] -translate-x-1/2 rounded-[50%] bg-cacao/25 blur-2xl"
              />
              <div
                ref={tilt}
                className="absolute inset-[18%] transition-transform duration-700 ease-[var(--ease-silk)]"
              >
                <div className="drift absolute inset-0" style={{ ["--dur" as string]: "7s", ["--amp" as string]: "-12px" }}>
                  <ViewTransition name={`produit-${product.slug}`} share="product-morph" default="none">
                    <div className="absolute inset-0">
                      <Image
                        src={product.image}
                        alt={`${product.name}, ${product.format}`}
                        fill
                        preload
                        fetchPriority="high"
                        sizes="(min-width: 1024px) 45vw, 90vw"
                        className="object-contain float-shadow"
                      />
                    </div>
                  </ViewTransition>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={media[index]}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.08 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src={media[index]}
                alt={`${product.name}, photographie d'ambiance ${index}`}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div role="group" aria-label="Visuels du produit" className="mt-4 flex gap-3">
        {media.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setIndex(i)}
            aria-pressed={index === i}
            className={`relative h-20 w-20 overflow-hidden bg-cream transition-opacity duration-500 ${
              index === i ? "opacity-100 ring-1 ring-cacao ring-offset-2 ring-offset-ivory" : "opacity-55 hover:opacity-100"
            }`}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="80px"
              className={i === 0 ? "object-contain p-2" : "object-cover"}
            />
            <span className="sr-only">Afficher le visuel {i + 1}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
