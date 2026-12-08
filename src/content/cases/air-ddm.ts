import type { CaseLayout } from "./types";

/** Maquettes « Cas 4 _ AIR DDM Intro », « détails » et « CTA Final ». Réglages au pixel près (px à 1920) ; le contenu est dans Sanity. */
export const airDdm: CaseLayout = {
  hero: {
    logoGap: 30,
  },
  endGap: 200,
  results: {
    barWidth: 799,
    place: {
      height: 597,
      titleSize: 65,
      titleLine: 77,
      title: 173,
      bar: 365,
      side: 220,
      left: 1009,
    },
    background: "/images/cases/case-results-bg.webp",
  },
  cta: {
    background: "/images/cases/case-cta-bg.webp",
  },
  intro: {
    width: 640,
    imageGap: 24,
    image: {
      w: 1325,
      h: 476,
    },
  },
  challenge: {
    leadWidth: 490,
  },
  sections: {
    s1: {
      gap: 125,
    },
    s2: {
      gap: 174,
    },
  },
  parts: {
    s1p1: {
      gap: 63,
      width: 615,
    },
    s1p2: {
      gap: 66,
      width: 605,
      x: 766,
      rowGap: 118,
    },
    s1p3: {
      gap: 105,
      width: 605,
      x: 766,
      rowGap: 118,
    },
    s2p1: {
      gap: 65,
      width: 660,
    },
  },
};
