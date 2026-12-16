"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { mainNav, site } from "@/config/site";
import { useUI } from "@/store/ui";
import { useDialog } from "@/lib/useDialog";

const ease = [0.22, 1, 0.36, 1] as const;

export function MobileMenu() {
  const { menuOpen, setMenu } = useUI();
  const ref = useDialog<HTMLDivElement>(menuOpen, () => setMenu(false));

  return (
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          ref={ref}
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-40 flex flex-col bg-ivory pt-[var(--header-h)] lg:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        >
          <nav aria-label="Menu mobile" className="container-x flex-1 overflow-y-auto pt-8">
            <ul className="space-y-1">
              {[{ href: "/", label: "Accueil" }, ...mainNav, { href: "/favoris", label: "Favoris" }].map(
                (item, i) => (
                  <li key={item.href} className="overflow-hidden">
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMenu(false)}
                        className="block py-1.5 font-display text-[2.4rem] leading-tight"
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <motion.div
            className="pointer-events-none absolute bottom-24 right-6 w-28 float-shadow-sm"
            initial={{ opacity: 0, y: 40, rotate: -12 }}
            animate={{ opacity: 1, y: 0, rotate: 8 }}
            transition={{ duration: 1.2, ease, delay: 0.5 }}
          >
            <Image src="/images/cut/tablette-lait.webp" alt="" width={1400} height={1661} sizes="112px" />
          </motion.div>
          <div className="container-x t-small border-t border-cacao/10 py-6 text-cacao-soft">
            <p>{site.contact.address.join(", ")}</p>
            {site.contact.email && (
              <a href={`mailto:${site.contact.email}`} className="link-draw">
                {site.contact.email}
              </a>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
