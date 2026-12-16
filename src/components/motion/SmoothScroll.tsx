"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useCart } from "@/store/cart";
import { useUI } from "@/store/ui";

let lenis: Lenis | null = null;

export function getLenis() {
  return lenis;
}

/**
 * Défilement amorti (Lenis) synchronisé avec ScrollTrigger.
 * Désactivé si l'utilisateur préfère réduire les animations.
 */
export function SmoothScroll() {
  const pathname = usePathname();
  const cartOpen = useCart((s) => s.isOpen);
  const searchOpen = useUI((s) => s.searchOpen);
  const menuOpen = useUI((s) => s.menuOpen);
  const introOpen = useUI((s) => s.introOpen);
  const locked = cartOpen || searchOpen || menuOpen || introOpen;

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  // Verrouille le défilement de la page quand un panneau est ouvert.
  useEffect(() => {
    if (locked) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  }, [locked]);

  // À chaque nouvelle page : retour en haut et recalcul des déclencheurs.
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true });
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => window.clearTimeout(id);
  }, [pathname]);

  return null;
}
