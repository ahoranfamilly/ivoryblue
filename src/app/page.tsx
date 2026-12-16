import { getCollections, getFeaturedProducts } from "@/lib/catalog";
import { PageTransition } from "@/components/motion/PageTransition";
import { Hero } from "@/components/home/Hero";
import { IntroOverlay } from "@/components/home/intro/IntroOverlay";
import { Manifesto } from "@/components/home/Manifesto";
import { CollectionsRail } from "@/components/home/CollectionsRail";
import { Selection } from "@/components/home/Selection";
import { AtelierReveal } from "@/components/home/AtelierReveal";
import { GalleryTeaser } from "@/components/home/GalleryTeaser";

export default async function HomePage() {
  const [collections, featured] = await Promise.all([getCollections(), getFeaturedProducts()]);

  return (
    <PageTransition>
      <IntroOverlay />
      <Hero />
      <Manifesto />
      <CollectionsRail collections={collections} />
      {featured.length > 0 && <Selection products={featured.slice(0, 4)} />}
      <AtelierReveal />
      <GalleryTeaser />
    </PageTransition>
  );
}
