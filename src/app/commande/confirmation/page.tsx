import type { Metadata } from "next";
import { Suspense } from "react";
import { PageTransition } from "@/components/motion/PageTransition";
import { OrderConfirmation } from "@/components/pages/OrderConfirmation";

export const metadata: Metadata = {
  title: "Commande enregistrée",
  robots: { index: false },
};

export default function ConfirmationPage() {
  return (
    <PageTransition>
      <div className="container-x pb-36 pt-[calc(var(--header-h)+5rem)]">
        <Suspense fallback={<div className="min-h-[40vh]" />}>
          <OrderConfirmation />
        </Suspense>
      </div>
    </PageTransition>
  );
}
