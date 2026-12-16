import type { Product } from "@/lib/commerce/types";
import { ProductCard } from "@/components/commerce/ProductCard";
import { RevealText } from "@/components/motion/RevealText";
import { TextLink } from "@/components/ui/Button";

export function Selection({ products }: { products: Product[] }) {
  return (
    <section aria-labelledby="selection-titre" className="container-x py-32 md:py-44">
      <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <RevealText id="selection-titre" className="t-display max-w-[14ch] text-ganache">
            La sélection de la saison
          </RevealText>
        </div>
        <div className="max-w-sm">
          <p className="t-body text-cacao-soft">
            Les chocolats que nous goûtons le plus volontiers en ce moment, à l&apos;atelier comme
            à la maison.
          </p>
          <TextLink href="/boutique" className="mt-6">
            Toute la boutique
          </TextLink>
        </div>
      </div>
      <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p, i) => (
          <li key={p.slug} className={i % 2 === 1 ? "lg:translate-y-16" : ""}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </section>
  );
}
