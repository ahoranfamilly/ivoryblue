import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getCollections, getProducts } from "@/lib/catalog";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, collections] = await Promise.all([getProducts(), getCollections()]);
  const url = (path: string) => new URL(path, site.url).toString();

  const pages = ["/", "/notre-histoire", "/collections", "/boutique", "/experience", "/galerie", "/contact"];

  return [
    ...pages.map((p) => ({ url: url(p), changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.8 })),
    ...collections.map((c) => ({ url: url(`/collections/${c.slug}`), changeFrequency: "monthly" as const, priority: 0.7 })),
    ...products.map((p) => ({
      url: url(`/boutique/${p.slug}`),
      changeFrequency: "weekly" as const,
      priority: 0.7,
      images: [url(p.image)],
    })),
  ];
}
