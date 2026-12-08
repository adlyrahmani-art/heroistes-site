import type { CaseLayout } from "./types";

/** Maquettes « Cas 2 _ Carpigiani Intro » et « Carpigiani CTA Final » (textes transcrits tels quels). Réglages au pixel près (px à 1920) ; le contenu est dans Sanity. */
export const carpigiani: CaseLayout = {
  tagsGap: 71,
  endGap: 143,
  results: {
    statSize: 94,
    barWidth: 721,
    background: "/images/cases/case-results-bg.webp",
  },
  cta: {
    background: "/images/cases/case-cta-bg.webp",
  },
  challenge: {
    width: 675,
  },
  chapters: [
    {
      gap: 130,
      colsGap: 79,
      imageGap: 10,
      blockGap: 58,
      imageSize: {
        w: 655,
        h: 369,
      },
    },
    {
      gap: 92,
      colsGap: 83,
      blockGap: 49,
      blockWidths: [610, 565],
      imageSize: {
        w: 663,
        h: 476,
      },
    },
    {
      gap: 130,
      colsGap: 35,
    },
  ],
  home: {
    logoWidth: 192,
  },
};
