import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import { site } from "@/config/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { StoreHydration } from "@/components/layout/StoreHydration";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { CartDrawer } from "@/components/commerce/CartDrawer";
import { SearchOverlay } from "@/components/commerce/SearchOverlay";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-bodoni",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name}, café et chocolat de Côte d'Ivoire`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: `${site.name}, café et chocolat de Côte d'Ivoire`,
    description: site.description,
    images: [
      {
        url: "/images/photo/tablette-feves.jpg",
        width: 1600,
        height: 2400,
        alt: "Tablette de chocolat noir parmi des fèves de cacao",
      },
    ],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f6f1e7",
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  ...(site.contact.email && { email: site.contact.email }),
  ...(site.contact.phone && { telephone: site.contact.phone }),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Aéroport international Félix-Houphouët-Boigny, salle d'embarquement",
    addressLocality: "Abidjan",
    addressCountry: "CI",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${bodoni.variable} ${jost.variable}`}>
      <body>
        <noscript>
          <style>{".hero-pending *{opacity:1!important}"}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        <Header />
        <MobileMenu />
        <main id="contenu" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <CartDrawer />
        <SearchOverlay />
        <StoreHydration />
        <SmoothScroll />
      </body>
    </html>
  );
}
