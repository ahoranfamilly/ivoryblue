"use client";

import Image from "next/image";
import Link from "next/link";
import { useDeferredValue, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { products } from "@/data/products";
import { collections } from "@/data/collections";
import { formatPrice } from "@/lib/format";
import { useDialog } from "@/lib/useDialog";
import { useUI } from "@/store/ui";
import { IconClose, IconSearch } from "@/components/ui/Icons";

const ease = [0.22, 1, 0.36, 1] as const;

/** Retire accents et majuscules pour une recherche tolérante (« creme » trouve « Crème »). */
export function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase().trim();
}

export function searchProducts(query: string) {
  const q = normalize(query);
  if (!q) return [];
  const terms = q.split(/\s+/);
  return products.filter((p) => {
    const haystack = normalize(
      [p.name, p.summary, p.type, p.origin ?? "", p.notes.join(" "), collections.find((c) => c.slug === p.collection)?.name ?? ""].join(" "),
    );
    return terms.every((t) => haystack.includes(t));
  });
}

const suggestions = ["Praliné", "Noir", "Coffret", "Caramel", "Madagascar"];

export function SearchOverlay() {
  const { searchOpen, setSearch } = useUI();
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);
  const results = useMemo(() => searchProducts(deferred), [deferred]);
  const close = () => {
    setSearch(false);
    setQuery("");
  };
  const ref = useDialog<HTMLDivElement>(searchOpen, close);

  return (
    <AnimatePresence>
      {searchOpen && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-ganache/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            aria-hidden
          />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label="Recherche"
            className="absolute inset-x-0 top-0 max-h-[88dvh] overflow-y-auto bg-ivory"
            data-lenis-prevent
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="container-x py-8 md:py-12">
              <div className="flex items-center gap-4 border-b border-cacao/30 pb-4 transition-colors focus-within:border-cacao">
                <IconSearch width={26} height={26} className="shrink-0" />
                <label htmlFor="recherche" className="sr-only">
                  Rechercher un chocolat
                </label>
                <input
                  id="recherche"
                  data-autofocus
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Un chocolat, une saveur, une origine…"
                  autoComplete="off"
                  className="min-w-0 flex-1 bg-transparent font-display text-[clamp(1.6rem,3.6vw,3rem)] leading-tight outline-none placeholder:text-cacao/35"
                />
                <button
                  type="button"
                  onClick={close}
                  className="grid h-11 w-11 shrink-0 place-items-center transition-transform duration-500 hover:rotate-90"
                >
                  <IconClose />
                  <span className="sr-only">Fermer la recherche</span>
                </button>
              </div>

              <div className="pt-8" aria-live="polite">
                {products.length === 0 ? (
                  <p className="t-body text-cacao-soft">
                    Nos chocolats arrivent bientôt dans la boutique.
                  </p>
                ) : !deferred.trim() ? (
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="t-small text-cacao-soft">Suggestions :</span>
                    {suggestions.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setQuery(s)}
                        className="t-small rounded-full border border-cacao/20 px-4 py-1.5 transition-colors hover:border-cacao hover:bg-cacao hover:text-ivory"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                ) : results.length === 0 ? (
                  <p className="t-body text-cacao-soft">
                    Aucun chocolat ne correspond à « {deferred} ». Essayez une saveur (caramel,
                    noisette) ou un type (noir, lait, blanc).
                  </p>
                ) : (
                  <>
                    <p className="t-small mb-6 text-cacao-soft">
                      {results.length} résultat{results.length > 1 ? "s" : ""}
                    </p>
                    <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                      {results.map((p, i) => (
                        <motion.li
                          key={p.slug}
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, ease, delay: i * 0.035 }}
                        >
                          <Link
                            href={`/boutique/${p.slug}`}
                            onClick={close}
                            className="group flex items-center gap-5 py-3"
                          >
                            <span className="grid h-20 w-20 shrink-0 place-items-center bg-cream">
                              <Image
                                src={p.image}
                                alt=""
                                width={100}
                                height={100}
                                className="h-14 w-14 object-contain float-shadow-sm transition-transform duration-700 ease-[var(--ease-silk)] group-hover:-translate-y-1 group-hover:scale-110"
                              />
                            </span>
                            <span>
                              <span className="block font-display text-xl leading-tight">
                                {p.name}
                              </span>
                              <span className="t-small text-cacao-soft">
                                {p.format}, {formatPrice(p.price)}
                              </span>
                            </span>
                          </Link>
                        </motion.li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
