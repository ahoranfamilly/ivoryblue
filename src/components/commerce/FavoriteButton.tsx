"use client";

import { motion } from "motion/react";
import { useFavorites } from "@/store/favorites";
import { useStoresHydrated } from "@/components/layout/StoreHydration";
import { IconHeart } from "@/components/ui/Icons";

interface FavoriteButtonProps {
  slug: string;
  name: string;
  className?: string;
  withLabel?: boolean;
}

export function FavoriteButton({ slug, name, className = "", withLabel = false }: FavoriteButtonProps) {
  const hydrated = useStoresHydrated();
  const active = useFavorites((s) => s.slugs.includes(slug)) && hydrated;
  const toggle = useFavorites((s) => s.toggle);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(slug);
      }}
      aria-pressed={active}
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <motion.span
        key={active ? "on" : "off"}
        initial={{ scale: active ? 0.6 : 1 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 520, damping: 14 }}
        className={active ? "text-gold-ink" : ""}
      >
        <IconHeart filled={active} />
      </motion.span>
      {withLabel ? (
        <span className="t-label">{active ? "Dans vos favoris" : "Ajouter aux favoris"}</span>
      ) : (
        <span className="sr-only">
          {active ? `Retirer ${name} des favoris` : `Ajouter ${name} aux favoris`}
        </span>
      )}
    </button>
  );
}
