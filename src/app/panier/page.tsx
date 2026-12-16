import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/PageTransition";
import { CartView } from "@/components/pages/CartView";
import { RevealText } from "@/components/motion/RevealText";

export const metadata: Metadata = {
  title: "Votre panier",
  robots: { index: false },
};

export default function CartPage() {
  return (
    <PageTransition>
      <div className="container-x pb-36 pt-[calc(var(--header-h)+4rem)]">
        <RevealText as="h1" immediate className="t-display mb-16 text-ganache">
          Votre panier
        </RevealText>
        <CartView />
      </div>
    </PageTransition>
  );
}
