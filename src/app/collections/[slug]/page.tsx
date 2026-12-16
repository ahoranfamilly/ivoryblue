import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCollection, getCollections, getProductsByCollection } from "@/lib/catalog";
import { PageTransition } from "@/components/motion/PageTransition";
import { RevealText } from "@/components/motion/RevealText";
import { Parallax } from "@/components/motion/Parallax";
import { ProductCard } from "@/components/commerce/ProductCard";
import { ComingSoon } from "@/components/commerce/ComingSoon";

export async function generateStaticParams() {
  const collections = await getCollections();
  return collections.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/collections/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) return {};
  return {
    title: collection.name,
    description: collection.description,
    alternates: { canonical: `/collections/${collection.slug}` },
  };
}

export default async function CollectionPage({ params }: PageProps<"/collections/[slug]">) {
  const { slug } = await params;
  const collection = await getCollection(slug);
  if (!collection) notFound();
  const [products, all] = await Promise.all([getProductsByCollection(collection.slug), getCollections()]);
  const others = all.filter((c) => c.slug !== collection.slug);

  return (
    <PageTransition>
      <header className="relative overflow-hidden bg-cream pb-20 pt-[calc(var(--header-h)+4rem)] md:pt-[calc(var(--header-h)+6rem)]">
        <div className="container-x grid items-end gap-10 md:grid-cols-12">
          <div className="relative z-10 md:col-span-7">
            <Link href="/collections" className="t-small link-draw text-cacao-soft">
              Toutes les collections
            </Link>
            <p className="t-label mt-8 text-gold-ink">{collection.short}</p>
            <RevealText as="h1" immediate className="t-display mt-4 text-ganache">
              {collection.name}
            </RevealText>
            <p className="t-body mt-8 max-w-[46ch] text-cacao-soft">{collection.description}</p>
          </div>
          <div className="relative md:col-span-5">
            <Parallax speed={-30} rotate={14} className="mx-auto w-[70%] max-w-[26rem] md:w-full">
              <div className="drift" style={{ ["--dur" as string]: "8s", ["--amp" as string]: "-16px" }}>
                <Image
                  src={collection.image}
                  alt=""
                  width={900}
                  height={900}
                  preload
                  sizes="(min-width: 768px) 30vw, 70vw"
                  className="h-auto w-full float-shadow"
                />
              </div>
            </Parallax>
          </div>
        </div>
      </header>

      <section aria-label={`Les créations ${collection.name}`} className="container-x py-24 md:py-32">
        {products.length === 0 ? (
          <ComingSoon />
        ) : (
          <ul className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((p, i) => (
              <li key={p.slug}>
                <ProductCard product={p} eager={i < 4} />
              </li>
            ))}
          </ul>
        )}
      </section>

      <nav aria-label="Autres collections" className="border-t border-cacao/10">
        <ul className="grid md:grid-cols-3">
          {others.map((c) => (
            <li key={c.slug} className="border-b border-cacao/10 md:border-b-0 md:border-r md:last:border-r-0">
              <Link
                href={`/collections/${c.slug}`}
                className="group flex items-center justify-between gap-6 px-[var(--gutter)] py-10 transition-colors duration-700 hover:bg-cream"
              >
                <span>
                  <span className="t-small block text-cacao-soft">{c.short}</span>
                  <span className="t-h2 block text-ganache">{c.name}</span>
                </span>
                <Image
                  src={c.image}
                  alt=""
                  width={160}
                  height={160}
                  className="h-20 w-20 object-contain float-shadow-sm transition-transform duration-700 ease-[var(--ease-silk)] group-hover:-translate-y-2 group-hover:rotate-6"
                />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </PageTransition>
  );
}
