"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { mainNav } from "@/config/site";
import { cartCount, useCart } from "@/store/cart";
import { useFavorites } from "@/store/favorites";
import { useUI } from "@/store/ui";
import { IconBag, IconHeart, IconSearch } from "@/components/ui/Icons";
import { Logo } from "./Logo";
import { useStoresHydrated } from "./StoreHydration";

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function Count({ value, label }: { value: number; label: string }) {
  return (
    <AnimatePresence initial={false}>
      {value > 0 && (
        <motion.span
          key={value}
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.4, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 22 }}
          className="absolute -right-2 -top-1.5 grid h-[1.1rem] min-w-[1.1rem] place-items-center rounded-full bg-cacao px-1 text-[0.65rem] font-medium leading-none text-ivory t-num"
        >
          {value}
          <span className="sr-only"> {label}</span>
        </motion.span>
      )}
    </AnimatePresence>
  );
}

export function Header() {
  const pathname = usePathname();
  const hydrated = useStoresHydrated();
  const lines = useCart((s) => s.lines);
  const openCart = useCart((s) => s.open);
  const favCount = useFavorites((s) => s.slugs.length);
  const { menuOpen, setMenu, setSearch } = useUI();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setHidden(y > 240 && y > last + 2 ? true : y < last - 2 ? false : (h) => h);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Une nouvelle page s'ouvre avec l'en-tête visible et le menu refermé.
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    setHidden(false);
  }
  useEffect(() => {
    useUI.getState().setMenu(false);
  }, [pathname]);

  const count = hydrated ? cartCount(lines) : 0;
  const favs = hydrated ? favCount : 0;
  const left = mainNav.slice(0, 3);
  const right = mainNav.slice(3);
  const solid = scrolled || menuOpen;

  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-700 ease-[var(--ease-silk)] ${
        hidden && !menuOpen ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        className={`absolute inset-0 transition-[background-color,backdrop-filter,border-color] duration-700 border-b ${
          solid
            ? "bg-ivory/85 backdrop-blur-xl border-cacao/10"
            : "bg-transparent border-transparent"
        }`}
        aria-hidden
      />
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-10 focus:bg-cacao focus:px-4 focus:py-2 focus:text-ivory"
      >
        Aller au contenu
      </a>

      <div className="container-x relative grid h-[var(--header-h)] grid-cols-[1fr_auto_1fr] items-center">
        {/* Gauche : menu mobile ou liens */}
        <div className="flex items-center">
          <button
            type="button"
            className="-ml-2 grid h-11 w-11 place-items-center lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            onClick={() => setMenu(!menuOpen)}
          >
            <span className="sr-only">{menuOpen ? "Fermer le menu" : "Ouvrir le menu"}</span>
            <span aria-hidden className="relative block h-3 w-6">
              <span
                className={`absolute left-0 top-0 h-px w-6 bg-current transition-transform duration-500 ease-[var(--ease-silk)] ${
                  menuOpen ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-px bg-current transition-all duration-500 ease-[var(--ease-silk)] ${
                  menuOpen ? "w-6 -translate-y-1.5 -rotate-45" : "w-4"
                }`}
              />
            </span>
          </button>
          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {left.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="t-label link-draw"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <Link href="/" aria-label="Ivoryblue, accueil" className="justify-self-center">
          <Logo />
        </Link>

        {/* Droite : liens et actions */}
        <div className="flex items-center justify-end gap-9">
          <nav aria-label="Navigation secondaire" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {right.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="t-label link-draw"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="-mr-2 flex items-center">
            <button
              type="button"
              onClick={() => setSearch(true)}
              className="grid h-11 w-11 place-items-center transition-opacity hover:opacity-60"
            >
              <IconSearch />
              <span className="sr-only">Rechercher un chocolat</span>
            </button>
            <Link
              href="/favoris"
              className="relative hidden h-11 w-11 place-items-center transition-opacity hover:opacity-60 sm:grid"
            >
              <span className="relative">
                <IconHeart />
                <Count value={favs} label="favoris" />
              </span>
              <span className="sr-only">Favoris</span>
            </Link>
            <button
              type="button"
              onClick={openCart}
              className="relative grid h-11 w-11 place-items-center transition-opacity hover:opacity-60"
            >
              <span className="relative">
                <IconBag />
                <Count value={count} label="articles" />
              </span>
              <span className="sr-only">Ouvrir le panier</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
