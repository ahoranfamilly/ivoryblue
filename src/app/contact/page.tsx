import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/config/site";
import { PageTransition } from "@/components/motion/PageTransition";
import { PageIntro } from "@/components/ui/PageIntro";
import { ContactForm } from "@/components/pages/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Écrire à Ivoryblue, venir à l'atelier du Marais : adresse, horaires et formulaire de contact.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <PageTransition>
      <PageIntro
        kicker="Contact"
        title="Écrivez-nous, ou passez à l'atelier"
        floater={{ src: "/images/cut/coeurs-praline.webp", w: 1000, h: 1323 }}
      />
      <div className="container-x grid gap-20 pb-36 md:grid-cols-12">
        <aside className="space-y-12 md:col-span-4">
          <div>
            <h2 className="t-label text-gold-ink">L&apos;atelier-boutique</h2>
            <address className="t-lead mt-4 not-italic">
              {site.contact.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </div>
          <div>
            <h2 className="t-label text-gold-ink">Horaires</h2>
            <dl className="mt-4 space-y-2">
              {site.contact.hours.map((h) => (
                <div key={h.days} className="flex justify-between gap-6 border-b border-cacao/10 pb-2 t-small">
                  <dt className="text-cacao-soft">{h.days}</dt>
                  <dd className="t-num">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="t-label text-gold-ink">Par e-mail ou téléphone</h2>
            <p className="mt-4 space-y-1">
              <a href={`mailto:${site.contact.email}`} className="t-body link-draw block w-fit">
                {site.contact.email}
              </a>
              <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="t-body link-draw block w-fit t-num">
                {site.contact.phone}
              </a>
            </p>
          </div>
        </aside>
        <section aria-labelledby="formulaire-titre" className="md:col-span-7 md:col-start-6">
          <h2 id="formulaire-titre" className="t-h2 mb-10 text-ganache">
            Envoyer un message
          </h2>
          <Suspense fallback={null}>
            <ContactForm />
          </Suspense>
        </section>
      </div>
    </PageTransition>
  );
}
