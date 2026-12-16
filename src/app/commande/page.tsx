import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/PageTransition";
import { RevealText } from "@/components/motion/RevealText";
import { CheckoutForm } from "@/components/pages/CheckoutForm";

export const metadata: Metadata = {
  title: "Commande",
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <PageTransition>
      <div className="container-x pb-36 pt-[calc(var(--header-h)+4rem)]">
        <RevealText as="h1" immediate className="t-display mb-16 text-ganache">
          Commande
        </RevealText>
        <CheckoutForm />
      </div>
    </PageTransition>
  );
}
