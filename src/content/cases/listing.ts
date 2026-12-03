import type { CaseNavItem } from "./types";

/** Expertises du filtre de la page « Cas clients », dans l'ordre de la maquette. */
export const expertises = [
  { key: "conseil", label: "Conseil" },
  { key: "commercial", label: "Développement commercial" },
  { key: "branding", label: "Branding et contenu" },
  { key: "digital", label: "Digital Experience" },
  { key: "acquisition", label: "Acquisition et performance" },
  // Masquée en attendant le retour de l'activité : { key: "cybersecurite", label: "Cybersécurité" },
] as const;

export type ExpertiseKey = (typeof expertises)[number]["key"];

/** Pastille : libellé affiché, et l'expertise à laquelle elle se rattache pour le filtre. */
export type CaseTag = { label: string; key?: ExpertiseKey };

export type Project = {
  slug: string;
  name: string;
  /** Nom court (projets voisins), quand il diffère. */
  shortName?: string;
  sector: string;
  /** « \n » force un retour à la ligne. */
  subtitle: string;
  /** Chiffre clé ; « + » et « ° » sont dessinés en traits fins. */
  figure: { value: string; suffix?: "+" | "°"; text: string };
  tags: CaseTag[];
  /** Projet pas encore terminé : carte visible mais sans lien, et absent des projets voisins. */
  soon?: boolean;
};

const acquisition: CaseTag = { label: "Acquisition et performance", key: "acquisition" };
const branding: CaseTag = { label: "Branding et contenu", key: "branding" };
const commercial: CaseTag = { label: "Développement commercial", key: "commercial" };
const conseil: CaseTag = { label: "Conseil", key: "conseil" };
const digital: CaseTag = { label: "Digital Experience", key: "digital" };

/** Les projets, du plus récent au plus ancien (maquette Figma « Page Cas clients — V2 Listing »). Cet ordre fixe aussi les projets voisins. */
export const projects: Project[] = [
  {
    slug: "bioport",
    name: "Bioport",
    sector: "Logistique & insertion",
    subtitle: "Développer les opportunités commerciales d’une logistique engagée",
    figure: { value: "400", suffix: "+", text: "contacts sélectionnés et activés, 3 RDV dès le 1er mois" },
    tags: [commercial, conseil, digital],
  },
  {
    slug: "carpigiani",
    name: "Carpigiani France",
    shortName: "Carpigiani",
    sector: "Industrie et équipement professionnel",
    subtitle: "Soutenir la saison commerciale et générer plus de 700 leads",
    figure: { value: "700", suffix: "+", text: "leads uniques générés en six mois de campagne" },
    tags: [acquisition, { label: "Branding et vidéos", key: "branding" }, digital, { label: "Assets pour les réseaux sociaux" }],
  },
  {
    slug: "beauchamp",
    name: "Beauchamp",
    sector: "Industrie et sous-traitance industrielle",
    subtitle: "Transformer l’expertise industrielle en opportunités commerciales",
    figure: { value: "70", suffix: "+", text: "leads par mois, avec des campagnes ciblées par matière" },
    tags: [acquisition, digital, { label: "Branding et Vidéos", key: "branding" }],
  },
  {
    slug: "air-ddm",
    name: "AIR DDM",
    sector: "Plateforme SaaS · Marketing par la data",
    subtitle: "Ouvrir des espaces de discussions avec les décideurs des grands comptes",
    figure: { value: "RDV", text: "obtenus avec des décideurs de grands comptes" },
    tags: [commercial, conseil],
  },
  {
    slug: "arkolia",
    name: "Arkolia",
    sector: "Énergie photovoltaïque",
    subtitle: "Une acquisition ciblée au service de projets à forte valeur",
    figure: { value: "≈30", text: "leads par mois sur 4 parcours sectoriels" },
    tags: [acquisition, digital],
  },
  {
    slug: "peektoria",
    name: "Peektoria",
    sector: "Santé · E-santé",
    subtitle: "Clarifier l’offre pour construire une stratégie digitale au service de l’acquisition",
    figure: { value: "En cours", text: "socle stratégique posé, refonte du site en cours" },
    tags: [conseil, branding, digital],
    soon: true,
  },
  {
    slug: "isotac",
    name: "Isotac",
    sector: "Industrie · Isolants techniques",
    subtitle: "Développer l’acquisition d’une\nindustrie de niche",
    figure: { value: "1 sur 2", text: "leads apportés convertis en client" },
    tags: [acquisition, branding, digital],
  },
  {
    slug: "orrizzon",
    name: "Orrizzon",
    sector: "Sourcing et fabrication sur mesure",
    subtitle: "Créer une marque pour ouvrir de nouvelles perspectives commerciales",
    figure: { value: "360", suffix: "°", text: "du nom au site : naming, identité et site web" },
    tags: [branding, conseil, digital],
  },
  {
    slug: "praneo",
    name: "Pranéo",
    sector: "Plateforme SaaS B2B et B2C",
    subtitle: "Orchestrer un lancement à double enjeu, professionnels et particuliers",
    figure: { value: "10", suffix: "+", text: "leads générés par jour grâce aux campagnes\u00a0d’acquisition" },
    tags: [acquisition, branding, conseil, { label: "SEO / Landing page" }],
  },
];

/** Les trois cas de l'accueil (Figma « Home page : section cas clients »). `logoWidth` en px de la maquette. */
export const homeCases = [
  { slug: "carpigiani", logoWidth: 192 },
  { slug: "beauchamp", logoWidth: 339 },
  { slug: "arkolia", logoWidth: 210 },
];

export const caseHref = (slug: string) => `/cas-clients/${slug}`;

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Projets voisins dans l'ordre du listing, en boucle, sans les projets pas encore terminés. */
export function getCaseNav(slug: string): { prev: CaseNavItem; next: CaseNavItem } | undefined {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0) return undefined;
  const item = (label: string, step: 1 | -1): CaseNavItem => {
    let j = i;
    do j = (j + step + projects.length) % projects.length;
    while (projects[j].soon);
    const p = projects[j];
    return { label, name: p.shortName ?? p.name, href: caseHref(p.slug), image: `/images/cases/${p.slug}.png` };
  };
  return { prev: item("Projet précédent", -1), next: item("Projet suivant", 1) };
}
