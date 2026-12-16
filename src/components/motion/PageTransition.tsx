import { ViewTransition, type ReactNode } from "react";

/**
 * Enveloppe de chaque page : l'ancienne page s'efface et la nouvelle monte
 * en fondu lors d'une navigation (API View Transitions du navigateur).
 * L'en-tête reste fixe pendant la transition.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
