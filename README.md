# Ivoryblue — café et chocolat de Côte d'Ivoire

Site e-commerce haut de gamme : vitrine immersive, catalogue filtrable, fiches produits, favoris, panier et prise de commande.

- **Next.js 16** (App Router, Cache Components, TypeScript) et **Tailwind CSS 4**
- **GSAP** (ScrollTrigger, SplitText) pour les animations au défilement, **Lenis** pour le défilement amorti, **Motion** pour les panneaux et les micro-interactions
- **View Transitions** de React pour les transitions entre les pages (l'image produit se transforme de la carte à la fiche)
- **Zustand** pour le panier et les favoris, enregistrés dans le navigateur
- **Zod** pour valider les commandes et les messages côté serveur

## Démarrer

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

Variable d'environnement facultative : `NEXT_PUBLIC_SITE_URL` (adresse publique du site, utilisée pour le SEO, le sitemap et les données structurées).

## Architecture

```
src/
  app/                    Pages (App Router)
    page.tsx              Accueil
    notre-histoire/       Histoire et valeurs
    collections/          Les 4 collections, puis une page par collection
    boutique/             Catalogue filtrable, puis fiche produit /boutique/[slug]
    experience/           Fabrication et visites de l'atelier
    galerie/              Mur d'images et visionneuse plein écran
    contact/              Coordonnées et formulaire
    favoris/ panier/ commande/
    api/commandes         Enregistre une commande (prix recalculés côté serveur)
    api/contact           Reçoit les messages du formulaire
    sitemap.ts robots.ts  Référencement
  config/site.ts          Nom, coordonnées, frais de port : à modifier ici
  data/                   Catalogue (produits, collections, galerie)
  lib/catalog.ts          Accès au catalogue (fonctions asynchrones, prêtes pour un CMS ou une base)
  lib/commerce/           Types, validation, commandes, paiement
  store/                  Panier, favoris, état de l'interface
  components/
    layout/               En-tête, menu mobile, pied de page, logo
    motion/               Défilement amorti, révélations de titres, parallaxe, zoom, transitions de page
    home/                 Sections de la page d'accueil
    commerce/             Cartes produits, panier, recherche, filtres, galerie produit
    pages/                Composants propres aux pages intérieures
    ui/                   Boutons, champs, accordéons, icônes
```

### Direction artistique

| Rôle | Valeur |
| --- | --- |
| Ivoire (fond) | `#f6f1e7` |
| Crème (surfaces) | `#ede4d3` |
| Cacao (texte) | `#3a2418` |
| Ganache (sections sombres) | `#150d09` |
| Or (touches) | `#b48c56`, `#85642f` pour le texte |
| Bleu Ivoryblue (logo, focus clavier) | `#263752` |

Typographies : **Bodoni Moda** (titres, contraste fin des didones) et **Jost** (texte courant). Les jetons sont définis dans `src/app/globals.css`.

## Intégrations à brancher

Le site est fonctionnel de bout en bout, mais trois points dépendent de services externes :

1. **Paiement en ligne** — `src/lib/commerce/payment.ts`. Aucun prestataire n'est branché : les commandes sont enregistrées au statut « en attente de paiement » et le client en est informé. Implémentez `PaymentProvider` (Stripe, Adyen, PayPlug, Mollie…) et renvoyez-le dans `getPaymentProvider()` : la page de commande redirigera automatiquement vers la page de paiement du prestataire. Ajoutez ensuite un webhook (`src/app/api/paiement/webhook/route.ts`) pour passer la commande au statut « payée ».
2. **Stockage des commandes** — `src/lib/commerce/orders.ts`. Les commandes sont gardées en mémoire (perdues au redémarrage). Remplacez `memoryRepository` par une implémentation base de données.
3. **Envoi des e-mails** — `src/app/api/contact/route.ts`. Les messages sont validés et journalisés ; branchez un service d'envoi (Resend, Brevo, Postmark…).

## Contenus à remplacer

Les textes reprennent les informations publiques sur Ivoryblue (gamme et prix publiés sur ivorybluecafe.com, articles de presse, annuaires d'Abidjan). À vérifier ou compléter :

- **Coordonnées** (`src/config/site.ts`) : la boutique est en salle d'embarquement de l'aéroport ; e-mail, téléphone et horaires sont vides, donc masqués ; aucun réseau social n'est renseigné.
- **Produits** (`src/data/products.ts`) : poids des tablettes, ingrédients complets, prix du Caramelo (3 000 ou 3 500 F CFA selon les pages), compatibilité des capsules.
- **Livraison** (`src/config/site.ts`, `shipping`) : 5 000 F CFA, offerte dès 50 000 F CFA ; montants à confirmer.
- **Histoire** (`src/app/notre-histoire/page.tsx`) : dates issues de la presse (2014 à 2025).

## Images

Les photographies proviennent d'[Unsplash](https://unsplash.com) (licence Unsplash, usage commercial autorisé). Ce sont des images d'illustration, pas les produits Ivoryblue : les visuels détourés (tablettes, fèves, espresso) ont été produits à partir de ces photographies. Remplacez-les par les photos des vrais emballages en gardant les mêmes noms de fichiers dans `public/images/`.

## Accessibilité et performances

- Préférence « réduire les animations » respectée partout (défilement natif, aucune animation décorative, transitions de page désactivées)
- Navigation au clavier, focus visible, panneaux modaux avec focus piégé et fermeture par Échap
- Images servies en AVIF/WebP aux bonnes dimensions par `next/image`, image principale préchargée
- Pages statiques pré-rendues, données structurées `Product` et `Organization`
