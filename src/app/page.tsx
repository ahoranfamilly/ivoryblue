import { getCollections, getFeaturedProducts } from "@/lib/catalog";
import { PageTransition } from "@/components/motion/PageTransition";
import { Hero } from "@/components/home/Hero";
import { Manifesto } from "@/components/home/Manifesto";
import { CollectionsRail } from "@/components/home/CollectionsRail";
import { Anatomy } from "@/components/home/Anatomy";
import { Selection } from "@/components/home/Selection";
import { AtelierReveal } from "@/components/home/AtelierReveal";
import { GalleryTeaser } from "@/components/home/GalleryTeaser";

export default async function HomePage() {
  const [collections, featured] = await Promise.all([getCollections(), getFeaturedProducts()]);

  return (
    <PageTransition>
      <Hero />
      <Manifesto />
      <CollectionsRail collections={collections} />
      {featured.length > 0 && <Selection products={featured.slice(0, 4)} />}
      <Anatomy />
      <AtelierReveal />
      <GalleryTeaser />
    </PageTransition>
  );
}
