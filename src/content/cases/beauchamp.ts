import type { CaseLayout } from "./types";

/** Maquettes « Cas 3 _ Beauchamp Intro » et « Beauchamp CTA Final » (textes transcrits tels quels). Réglages au pixel près (px à 1920) ; le contenu est dans Sanity. */
export const beauchamp: CaseLayout = {
  tagsGap: 95,
  endGap: 150,
  results: {
    statSize: 94,
    barWidth: 721,
    place: {
      height: 597,
      title: 101,
      bar: 424,
      side: 138,
      textShift: -16,
      left: 994,
      cols: [296, 247],
      summary: 383,
    },
    background: "/images/cases/case-results-bg.webp",
  },
  cta: {
    background: "/images/cases/case-cta-bg.webp",
  },
  chapters: [
    {
      gap: 94,
      colsGap: 79,
      imageGap: 10,
      blockGap: 45,
      blockWidths: [620, 580],
    },
    {
      gap: 110,
      blockGap: 47,
    },
    {
      gap: 172,
      colsGap: 88,
    },
  ],
  home: {
    logoWidth: 339,
  },
};
