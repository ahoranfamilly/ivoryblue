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
    "Tablettes de grand cru, bonbons de chocolat, truffes et coffrets Ivoryblue. Filtrez par collection ou par type de chocolat.",
  alternates: { canonical: "/boutique" },
};

export default async function ShopPage() {
  const [products, collections] = await Promise.all([getProducts(), getCollections()]);

  return (
    <PageTransition>
      <PageIntro
        kicker="Boutique"
        title="Tous nos chocolats"
        lead="Livrés à Abidjan sous 48 heures, dans un emballage isotherme. Ou retirés à l'atelier, le jour même."
        floater={{ src: "/images/cut/bonbon-or.webp", w: 474, h: 462 }}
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
