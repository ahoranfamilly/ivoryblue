import type { ReactNode } from "react";
import { IconPlus } from "./Icons";

/**
 * Accordéon natif (<details>) : accessible au clavier et lisible sans JavaScript.
 * L'ouverture est animée en CSS via interpolate-size quand le navigateur le permet.
 */
export function AccordionItem({ title, children, open }: { title: string; children: ReactNode; open?: boolean }) {
  return (
    <details open={open} className="group border-t border-cacao/15 [interpolate-size:allow-keywords] last:border-b">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 [&::-webkit-details-marker]:hidden">
        <span className="t-label">{title}</span>
        <IconPlus
          width={16}
          height={16}
          className="shrink-0 transition-transform duration-500 ease-[var(--ease-silk)] group-open:rotate-45"
        />
      </summary>
      <div className="t-small max-w-[56ch] pb-6 text-cacao-soft">{children}</div>
    </details>
  );
}
