import type { Metadata } from "next";
import { gallery } from "@/data/gallery";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageIntro } from "@/components/ui/PageIntro";
import { GalleryGrid } from "@/components/pages/GalleryGrid";

export const metadata: Metadata = {
  title: "Galerie",
  description: "Les chocolats Ivoryblue en images : tablettes, bonbons, truffes et coffrets photographiés à l'atelier.",
  alternates: { canonical: "/galerie" },
};

export default function GalleryPage() {
  return (
    <PageTransition>
      <PageIntro
        kicker="Galerie"
        title="La matière, de près"
        lead="Cassures, brillances, poudres de cacao : ce que l'on voit avant de goûter."
      />
      <section aria-label="Photographies" className="container-x overflow-hidden pb-40">
        <GalleryGrid images={gallery} />
      </section>
    </PageTransition>
  );
}
