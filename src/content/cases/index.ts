import { airDdm } from "./air-ddm";
import { arkolia } from "./arkolia";
import { beauchamp } from "./beauchamp";
import { bioport } from "./bioport";
import { carpigiani } from "./carpigiani";
import { isotac } from "./isotac";
import { orrizzon } from "./orrizzon";
import { peektoria } from "./peektoria";
import { praneo } from "./praneo";
import type { CaseExtras, StaticCase } from "./types";

export type * from "./types";
export { caseHref, expertises, getCaseNav, getProject, projects } from "./listing";
export type { CaseTag, ExpertiseKey, Project } from "./listing";

const staticCases: Record<string, StaticCase> = { "air-ddm": airDdm, arkolia, bioport, isotac, orrizzon, peektoria };
const extras: Record<string, CaseExtras> = { praneo, carpigiani, beauchamp, ...staticCases };

/** Sections de fin de page d'un cas (contenu statique provisoire) ; vide si le slug n'en a pas. */
export function getCaseExtras(slug: string): CaseExtras {
  return Object.hasOwn(extras, slug) ? extras[slug] : {};
}

/** Cas entièrement rédigé dans le code (pas encore dans Sanity). */
export function getStaticCase(slug: string): StaticCase | undefined {
  return Object.hasOwn(staticCases, slug) ? staticCases[slug] : undefined;
}

export const staticCaseSlugs = Object.keys(staticCases);
