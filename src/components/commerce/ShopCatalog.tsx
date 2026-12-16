"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import type { ChocolateType, Collection, CollectionSlug, Product } from "@/lib/commerce/types";
import { typeLabels } from "@/lib/format";
import { IconSearch } from "@/components/ui/Icons";
import { ProductCard } from "./ProductCard";
import { normalize } from "./SearchOverlay";

type Sort = "selection" | "prix-asc" | "prix-desc" | "nom";

const sorts: { value: Sort; label: string }[] = [
  { value: "selection", label: "Notre sélection" },
  { value: "prix-asc", label: "Prix croissant" },
  { value: "prix-desc", label: "Prix décroissant" },
  { value: "nom", label: "Nom, de A à Z" },
];

const types: ChocolateType[] = ["noir", "lait", "blanc", "assortiment"];

function Chip({
  active,
  onClick,
  children,
  count,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
  count?: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`t-small relative shrink-0 whitespace-nowrap rounded-full border px-4 py-2 transition-colors duration-500 ${
        active ? "border-cacao bg-cacao text-ivory" : "border-cacao/20 hover:border-cacao/60"
      }`}
    >
      {children}
      {count !== undefined && (
        <span className={`ml-1.5 t-num ${active ? "text-ivory/60" : "text-cacao-soft"}`}>{count}</span>
      )}
    </button>
  );
}

/**
 * Catalogue filtrable : collection, type de chocolat, recherche et tri.
 * La collection choisie est inscrite dans l'adresse (?collection=…), pour pouvoir partager le lien.
 */
export function ShopCatalog({ products, collections }: { products: Product[]; collections: Collection[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const initial = params.get("collection") as CollectionSlug | null;
  const [collection, setCollection] = useState<CollectionSlug | null>(
    initial && collections.some((c) => c.slug === initial) ? initial : null,
  );
  const [type, setType] = useState<ChocolateType | null>(null);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<Sort>("selection");
  const deferredQuery = useDeferredValue(query);

  const chooseCollection = (slug: CollectionSlug | null) => {
    setCollection(slug);
    const next = new URLSearchParams(params.toString());
    if (slug) next.set("collection", slug);
    else next.delete("collection");
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const results = useMemo(() => {
    const q = normalize(deferredQuery);
    const list = products.filter((p) => {
      if (collection && p.collection !== collection) return false;
      if (type && p.type !== type) return false;
      if (q) {
        const hay = normalize([p.name, p.summary, p.notes.join(" "), p.origin ?? ""].join(" "));
        if (!q.split(/\s+/).every((t) => hay.includes(t))) return false;
      }
      return true;
    });
    const sorted = [...list];
    if (sort === "prix-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "prix-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "nom") sorted.sort((a, b) => a.name.localeCompare(b.name, "fr"));
    return sorted;
  }, [products, collection, type, deferredQuery, sort]);

  const countFor = (slug: CollectionSlug) => products.filter((p) => p.collection === slug).length;
  const hasFilters = collection || type || query;

  return (
    <div>
      <div className="sticky top-0 z-20 -mx-[var(--gutter)] border-b border-cacao/10 bg-ivory/90 px-[var(--gutter)] py-5 backdrop-blur-xl">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Collections" className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1">
            <Chip active={!collection} onClick={() => chooseCollection(null)} count={products.length}>
              Tout
            </Chip>
            {collections.map((c) => (
              <Chip
                key={c.slug}
                active={collection === c.slug}
                onClick={() => chooseCollection(c.slug)}
                count={countFor(c.slug)}
              >
                {c.name}
              </Chip>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <label className="relative flex items-center">
              <span className="sr-only">Rechercher dans la boutique</span>
              <IconSearch width={16} height={16} className="absolute left-0 text-cacao-soft" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher"
                className="t-small w-44 border-b border-cacao/25 bg-transparent py-2 pl-6 outline-none transition-colors placeholder:text-cacao-soft focus:border-cacao"
              />
            </label>
            <label className="t-small flex items-center gap-2">
              <span className="text-cacao-soft">Trier</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="cursor-pointer border-b border-cacao/25 bg-transparent py-2 pr-1 outline-none focus:border-cacao"
              >
                {sorts.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
        <div role="group" aria-label="Type de chocolat" className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
          {types.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={type === t}
              onClick={() => setType(type === t ? null : t)}
              className={`t-small link-draw ${type === t ? "text-ganache [background-size:100%_1px]" : "text-cacao-soft"}`}
            >
              {typeLabels[t]}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between py-8">
        <p className="t-small text-cacao-soft" aria-live="polite">
          {results.length} chocolat{results.length > 1 ? "s" : ""}
        </p>
        {hasFilters && (
          <button
            type="button"
            className="t-small link-draw"
            onClick={() => {
              chooseCollection(null);
              setType(null);
              setQuery("");
            }}
          >
            Effacer les filtres
          </button>
        )}
      </div>

      {results.length === 0 ? (
        <div className="py-24 text-center">
          <p className="t-lead">Aucun chocolat ne correspond à ces critères.</p>
          <p className="t-small mt-3 text-cacao-soft">
            Retirez un filtre ou essayez un autre mot, par exemple « praliné ».
          </p>
        </div>
      ) : (
        <motion.ul layout className="grid gap-x-6 gap-y-14 pb-32 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <AnimatePresence mode="popLayout" initial={false}>
            {results.map((p, i) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: Math.min(i, 8) * 0.03 }}
              >
                <ProductCard product={p} eager={i < 4} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}
