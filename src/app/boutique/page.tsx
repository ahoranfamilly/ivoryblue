import type { Metadata } from "next";
import { Suspense } from "react";
import { getCollections, getProducts } from "@/lib/catalog";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageIntro } from "@/components/ui/PageIntro";
import { ShopCatalog } from "@/components/commerce/ShopCatalog";
import { ProductCard } from "@/components/commerce/ProductCard";
import { ComingSoon } from "@/components/commerce/ComingSoon";

export const metadata: Metadata = {
  title: "Boutique",
  description:
    "Tablettes de chocolat noir, tablettes vegan au lait de cajou et cafés Ivoryblue en grains ou moulus. Filtrez par collection ou par type.",
  alternates: { canonical: "/boutique" },
};

export default async function ShopPage() {
  const [products, collections] = await Promise.all([getProducts(), getCollections()]);

  return (
    <PageTransition>
      <PageIntro
        kicker="Boutique"
        title="Nos chocolats et nos cafés"
        lead="Tablettes et cafés faits en Côte d'Ivoire, livrées chez vous à Abidjan."
        floater={{ src: "/images/cut/tablette-lait.webp", w: 1400, h: 1661 }}
      />
      <div className="container-x">
        {products.length === 0 ? (
          <div className="pb-16">
            <ComingSoon />
          </div>
        ) : (
          <Suspense
            fallback={
              <ul className="grid gap-x-6 gap-y-14 pb-32 pt-40 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {products.map((p) => (
                  <li key={p.slug}>
                    <ProductCard product={p} />
                  </li>
                ))}
              </ul>
            }
          >
            <ShopCatalog products={products} collections={collections} />
          </Suspense>
        )}
      </div>
    </PageTransition>
  );
}
