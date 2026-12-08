import type { CaseLayout } from "./types";

/** Maquettes « Cas 1 _ Pranéo Intro » et « Praneo CTA Final » (textes transcrits tels quels). Réglages au pixel près (px à 1920) ; le contenu est dans Sanity. */
export const praneo: CaseLayout = {
  results: {
    background: "/images/cases/case-results-bg.webp",
  },
  cta: {
    background: "/images/cases/praneo-cta-bg.webp",
    bar: true,
  },
  chapters: [
    undefined,
    {
      blockGap: 84,
    },
  ],
};
