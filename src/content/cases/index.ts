import { airDdm } from "./air-ddm";
import { arkolia } from "./arkolia";
import { beauchamp } from "./beauchamp";
import { bioport } from "./bioport";
import { carpigiani } from "./carpigiani";
import { isotac } from "./isotac";
import { orrizzon } from "./orrizzon";
import { peektoria } from "./peektoria";
import { praneo } from "./praneo";
import type { CaseLayout } from "./types";

export type * from "./types";
export { caseHref, expertises, getCaseNav, projectFromSanity } from "./listing";
export type { CardData, CaseTag, ExpertiseKey, Project } from "./listing";

const layouts: Record<string, CaseLayout> = { "air-ddm": airDdm, arkolia, beauchamp, bioport, carpigiani, isotac, orrizzon, peektoria, praneo };

/** Réglages au pixel près d'un cas ; vides pour un cas créé dans le Studio (valeurs par défaut). */
export function getCaseLayout(slug: string): CaseLayout {
  return Object.hasOwn(layouts, slug) ? layouts[slug] : {};
}
