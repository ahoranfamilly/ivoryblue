import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { collectionName, getProduct, getProducts, getRelatedProducts } from "@/lib/catalog";
import { formatPrice, typeLabels } from "@/lib/format";
import { PageTransition } from "@/components/motion/PageTransition";
import { RevealText } from "@/components/motion/RevealText";
import { ProductGallery } from "@/components/commerce/ProductGallery";
import { AddToCart } from "@/components/commerce/AddToCart";
import { ProductCard } from "@/components/commerce/ProductCard";
import { AccordionItem } from "@/components/ui/Accordion";

export async function generateStaticParams() {
  const products = await getProducts();
  // Avec Cache Components, la liste ne peut pas être vide : sans produit, on
  // donne un identifiant fictif que la page traite comme introuvable (404).
  if (products.length === 0) return [{ slug: "aucun-produit" }];
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/boutique/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return {};
  return {
    title: product.name,
    description: `${product.summary} ${product.format}, ${formatPrice(product.price)}.`,
    alternates: { canonical: `/boutique/${product.slug}` },
    openGraph: {
      title: `${product.name} | ${site.name}`,
      description: product.summary,
      images: [{ url: product.gallery[0] ?? product.image }],
    },
  };
}

export default async function ProductPage({ params }: PageProps<"/boutique/[slug]">) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();
  const related = await getRelatedProducts(product);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: [product.image, ...product.gallery].map((src) => new URL(src, site.url).toString()),
    brand: { "@type": "Brand", name: site.name },
    offers: {
      "@type": "Offer",
      price: String(product.price),
      priceCurrency: site.currency,
      availability: "https://schema.org/InStock",
      url: new URL(`/boutique/${product.slug}`, site.url).toString(),
    },
  };

  const facts = [
    { label: product.type === "cafe" ? "Gamme" : "Chocolat", value: typeLabels[product.type] },
    product.cacao && { label: "Cacao", value: product.cacao },
    product.origin && { label: "Origine", value: product.origin },
    { label: "Format", value: product.format },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <PageTransition>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="container-x pt-[calc(var(--header-h)+1.5rem)]">
        <nav aria-label="Fil d'Ariane" className="t-small text-cacao-soft">
          <ol className="flex flex-wrap gap-2">
            <li>
              <Link href="/boutique" className="link-draw">
                Boutique
              </Link>
              <span aria-hidden className="ml-2">/</span>
            </li>
            <li>
              <Link href={`/collections/${product.collection}`} className="link-draw">
                {collectionName(product.collection)}
              </Link>
              <span aria-hidden className="ml-2">/</span>
            </li>
            <li aria-current="page" className="text-cacao">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-12 pb-28 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <ProductGallery product={product} />
          </div>

          <div className="lg:col-span-5 lg:pt-6">
            <p className="t-label text-gold-ink">{collectionName(product.collection)}</p>
            <RevealText as="h1" immediate className="t-h1 mt-4 text-ganache">
              {product.name}
            </RevealText>
            <p className="t-lead mt-6 text-cacao">{product.summary}</p>
            <p className="mt-8 font-display text-3xl t-num">{formatPrice(product.price)}</p>
            <p className="t-small text-cacao-soft">Prix TTC, {product.format.toLowerCase()}</p>

            <div className="mt-10">
              <AddToCart product={product} />
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-cacao/15 pt-8">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="t-small text-cacao-soft">{f.label}</dt>
                  <dd className="t-small mt-0.5 text-cacao">{f.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-10">
              <AccordionItem title="Description" open>
                <p>{product.description}</p>
              </AccordionItem>
              <AccordionItem title="Saveurs">
                <ul className="flex flex-wrap gap-2">
                  {product.notes.map((n) => (
                    <li key={n} className="rounded-full border border-cacao/20 px-3 py-1 text-cacao">
                      {n}
                    </li>
                  ))}
                </ul>
                {product.pairing && <p className="mt-4">À marier avec : {product.pairing}</p>}
              </AccordionItem>
              <AccordionItem title="Ingrédients et allergènes">
                {product.ingredients && <p className="mb-3">{product.ingredients}</p>}
                {product.allergens && <p className="mb-3">{product.allergens}</p>}
                {!product.ingredients && (
                  <p>
                    La liste complète des ingrédients et des allergènes figure sur l&apos;emballage.
                    Pour toute question, écrivez-nous.
                  </p>
                )}
              </AccordionItem>
              <AccordionItem title="Conservation et livraison">
                <p>
                  {product.conservation ??
                    "À conserver au sec, à l'abri de la chaleur et de la lumière."}
                </p>
                <p className="mt-3">
                  Livraison à domicile à Abidjan, offerte dès {formatPrice(site.shipping.freeFrom)}{" "}
                  d&apos;achat.
                </p>
              </AccordionItem>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section aria-labelledby="associes-titre" className="border-t border-cacao/10 bg-cream/50 py-24 md:py-32">
          <div className="container-x">
            <RevealText id="associes-titre" className="t-h1 mb-14 text-ganache">
              À goûter aussi
            </RevealText>
            <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
