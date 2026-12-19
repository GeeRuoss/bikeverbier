// Référence unique des coordonnées et des routes.
// Modifier ICI se répercute partout (nav, footer, JSON-LD, hreflang…).

export const SITE = {
  domain: 'https://www.bikeverbier.ch',
  phoneDisplay: '+41 77 450 67 26',
  phoneHref: 'tel:+41774506726',
  whatsapp: 'https://wa.me/41774506726',
  instagram: 'https://www.instagram.com/bikeverbier.ch',
  // Fiche Google Maps (Google Business Profile « Bikeverbier.ch », 5,0 étoiles).
  googleMaps: 'https://www.google.com/maps/place/Bikeverbier.ch',
  contactEmail: 'info@bikeverbier.ch',
  credits: {
    by: 'Ruoss! Communication',
    photos: 'Tiffany Troillet Photography',
    photosUrl: 'https://www.tiffanytroillet.ch',
  },
} as const;

// Trois langues depuis le 22.09.2026 : FR (racine), EN (/en/), DE (/de/).
export type Lang = 'fr' | 'en' | 'de';
export const LANGS = ['fr', 'en', 'de'] as const;

// Code de langue HTML, og:locale et hreflang de chaque version.
export const LOCALES: Record<Lang, string> = { fr: 'fr-FR', en: 'en-GB', de: 'de-CH' };

// Routes équivalentes FR <-> EN <-> DE. Sert au routage, aux hreflang et au sélecteur de langue.
// FR et EN gardent les slugs historiques (cf. README : zéro redirection, zéro perte SEO).
// DE est nouveau (09.2026) : slugs allemands, pensés pour les recherches alémaniques.
// Slash final OBLIGATOIRE : GitHub Pages sert /guide/ (301 depuis /guide), et le sitemap
// liste les URLs avec slash. Canonical, hreflang et liens internes doivent correspondre.
export const ROUTES = [
  { key: 'home', fr: '/', en: '/en/', de: '/de/' },
  { key: 'guide', fr: '/guide/', en: '/en/guide/', de: '/de/mtb-guide-verbier/' },
  { key: 'ebike', fr: '/ebike-verbier/', en: '/en/ebike-verbier/', de: '/de/e-bike-verbier/' },
  { key: 'entreprise', fr: '/entreprise/', en: '/en/entreprise/', de: '/de/teambuilding-verbier/' },
  { key: 'nepal', fr: '/nepal/', en: '/en/nepal/', de: '/de/nepal/' },
  { key: 'cours', fr: '/cours-vtt-verbier/', en: '/en/cours-vtt-verbier/', de: '/de/mtb-kurse-verbier/' },
  { key: 'location', fr: '/location-ebike-verbier/', en: '/en/location-ebike-verbier/', de: '/de/fahrradverleih-verbier/' },
  { key: 'itineraires', fr: '/vtt-verbier/', en: '/en/vtt-verbier/', de: '/de/mountainbike-verbier/' },
  { key: 'contact', fr: '/contact/', en: '/en/contact/', de: '/de/kontakt/' },
] as const;

export type RouteKey = (typeof ROUTES)[number]['key'];

export function pathFor(key: RouteKey, lang: Lang): string {
  const r = ROUTES.find((x) => x.key === key);
  return r ? r[lang] : '/';
}
