import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageIntro } from "@/components/ui/PageIntro";
import { FavoritesList } from "@/components/pages/FavoritesList";

export const metadata: Metadata = {
  title: "Vos favoris",
  robots: { index: false },
};

export default function FavoritesPage() {
  return (
    <PageTransition>
      <PageIntro title="Vos favoris" lead="Les chocolats que vous avez gardés, enregistrés sur cet appareil." />
      <section aria-label="Liste des favoris" className="container-x pb-36">
        <FavoritesList />
      </section>
    </PageTransition>
  );
}
