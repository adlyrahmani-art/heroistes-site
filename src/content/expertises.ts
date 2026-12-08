/**
 * Pages Expertises (Figma « Heroistes Website — Final Pages »), dans l'ordre des onglets. Le contenu est dans Sanity
 * (documents « expertise-{slug} ») ; ici l'adresse, l'ordre et les réglages au pixel près.
 */
export type Expertise = {
  /** Adresse de la page. */
  slug: string;
  /** Nom par défaut (sert à relier les cartes de l'accueil) ; celui de Sanity est affiché. */
  name: string;
  /** Titre sur deux lignes, plus petit. */
  longTitle?: boolean;
  /** Corps du nom dans le visuel principal (px de la maquette). */
  nameSize: number;
  /**
   * Photo reprise de la maquette, dégradé sombre déjà incrusté (l'original manque).
   * À retirer quand l'original est fourni.
   */
  shaded?: boolean;
};

export const expertisePages: Expertise[] = [
  { slug: "conseil", name: "Conseil", nameSize: 120 },
  { slug: "developpement-commercial", name: "Développement commercial", longTitle: true, nameSize: 88, shaded: true },
  { slug: "branding", name: "Branding et contenu", nameSize: 117 },
  { slug: "digital", name: "Digital experience", nameSize: 120 },
  { slug: "acquisition", name: "Acquisition et performance", longTitle: true, nameSize: 89, shaded: true },
];

export const expertiseHref = (slug: string) => `/${slug}`;

/** Identifiant du document Sanity d'une expertise. */
export const expertiseDocId = (slug: string) => `expertise-${slug}`;

export function getExpertise(slug: string): Expertise {
  const e = expertisePages.find((x) => x.slug === slug);
  if (!e) throw new Error(`Expertise inconnue : ${slug}`);
  return e;
}
