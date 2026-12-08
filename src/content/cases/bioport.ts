import type { CaseLayout } from "./types";

/** Maquettes « Cas 6 _ Bioport », « details » et « CTA Final ». Lien de la page créée : URL à fournir. Réglages au pixel près (px à 1920) ; le contenu est dans Sanity. */
export const bioport: CaseLayout = {
  hero: {
    headHeight: 339,
    introGap: 32,
    introWidth: 690,
    top: 165,
    bottom: 54,
  },
  tagsGap: 76,
  endGap: 132,
  results: {
    statSize: 94,
    barWidth: 721,
    place: {
      height: 768,
      titleSize: 92,
      titleLine: 108,
      title: 273,
      bar: 529,
      side: 254,
      summary: 510,
    },
    background: "/images/cases/case-results-bg.webp",
  },
  cta: {
    subtitleGap: 71,
    background: "/images/cases/case-cta-bg.webp",
  },
  intro: {
    width: 645,
    imageGap: 66,
    image: {
      w: 1325,
      h: 476,
    },
  },
  challenge: {
    leadWidth: 510,
    gap: 44,
  },
  sections: {
    s1: {
      gap: 96,
    },
    s2: {
      gap: 104,
    },
    s3: {
      gap: 99,
    },
    s4: {
      gap: 113,
    },
    s5: {
      gap: 145,
    },
    s6: {
      gap: 145,
    },
    s7: {
      gap: 117,
    },
    s8: {
      gap: 100,
    },
  },
  parts: {
    s1p1: {
      gap: 73,
      width: 1335,
    },
    s2p1: {
      gap: 80,
      width: 590,
      image: {
        w: 630,
        h: 345,
      },
    },
    s3p1: {
      gap: 92,
      width: 590,
      image: {
        w: 630,
        h: 345,
      },
    },
    s3p2: {
      gap: 79,
      width: 610,
      image: {
        w: 670,
        h: 345,
      },
    },
    s3p3: {
      gap: 79,
      width: 580,
      image: {
        w: 630,
        h: 345,
      },
    },
    s4p1: {
      gap: 39,
      width: 1260,
    },
    s4p2: {
      gap: 63,
      image: {
        w: 1325,
        h: 476,
      },
    },
    s5p1: {
      gap: 51,
      width: 1260,
    },
    s6p1: {
      gap: 39,
      width: 1285,
    },
    s7p1: {
      gap: 60,
      width: 650,
      image: {
        w: 630,
        h: 345,
      },
    },
    s8p1: {
      gap: 75,
      width: 650,
    },
  },
};
