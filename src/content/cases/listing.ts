import { clean } from "@/sanity/lib/clean";
import { imageUrl, type ImageInput } from "@/sanity/lib/image";
import type { CASES_PAGE_QUERY_RESULT } from "../../../sanity.types";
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

type Img = { src: string; alt: string; w: number; h: number };

/** Carte d'un cas (contenu Sanity, onglet « Carte »). */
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
  card?: string;
  nav?: string;
  /** Photo et logo blanc de la section Cas clients de l'accueil. */
  home?: { photo?: string; logo?: Img };
};

export type CardData = NonNullable<NonNullable<CASES_PAGE_QUERY_RESULT>["cases"]>[number];

const shown = new Set<string>(expertises.map((e) => e.key));

/** Logo détouré servi à sa taille réelle (PNG découpé à 1:1 dans la maquette 1920). */
function native(image: (ImageInput & { alt?: string | null; asset?: { metadata?: { dimensions?: { width?: number; height?: number } | null } | null } | null }) | null | undefined): Img | undefined {
  const d = image?.asset?.metadata?.dimensions;
  const src = d?.width ? imageUrl(image, Math.round(d.width)) : null;
  return src && d?.width && d.height ? { src, alt: clean(image?.alt) ?? "", w: Math.round(d.width), h: Math.round(d.height) } : undefined;
}

export function projectFromSanity(c: CardData): Project {
  // Titre complet de la carte (« Carpigiani France ») ; le nom du client sert à l'en-tête de la page
  const name = c.title || c.clientName || "";
  const suffix = clean(c.figure?.suffix);
  return {
    slug: clean(c.slug) ?? "",
    name,
    shortName: c.shortName ?? undefined,
    sector: c.sector ?? "",
    subtitle: c.cardSubtitle ?? "",
    figure: { value: c.figure?.value ?? "", suffix: suffix === "+" || suffix === "°" ? suffix : undefined, text: c.figure?.text ?? "" },
    tags: (c.tags ?? []).map((t) => {
      const key = clean(t.expertise);
      return { label: t.label ?? "", key: key && shown.has(key) ? (key as ExpertiseKey) : undefined };
    }),
    soon: !!c.soon,
    card: imageUrl(c.cardImage, 780, 500) ?? undefined,
    nav: imageUrl(c.navImage, 280, 386) ?? undefined,
    home: { photo: imageUrl(c.homeImage, 1325, 476) ?? undefined, logo: native(c.homeLogo) },
  };
}

export const caseHref = (slug: string) => `/cas-clients/${slug}`;

/** Projets voisins dans l'ordre de la page « Cas clients », en boucle, sans les projets pas encore terminés. */
export function getCaseNav(projects: Project[], slug: string): { prev: CaseNavItem; next: CaseNavItem } | undefined {
  const i = projects.findIndex((p) => p.slug === slug);
  if (i < 0 || projects.every((p, j) => j === i || p.soon)) return undefined;
  const item = (label: string, step: 1 | -1): CaseNavItem => {
    let j = i;
    do j = (j + step + projects.length) % projects.length;
    while (projects[j].soon);
    const p = projects[j];
    return { label, name: p.shortName ?? p.name, href: caseHref(p.slug), image: p.nav ?? "" };
  };
  return { prev: item("Projet précédent", -1), next: item("Projet suivant", 1) };
}
