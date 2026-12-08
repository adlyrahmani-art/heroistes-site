import type { CaseLayout } from "./types";

/** Maquettes « Cas 9 _ Peektoria », « details » et « CTA Final ». Réglages au pixel près (px à 1920) ; le contenu est dans Sanity. */
export const peektoria: CaseLayout = {
  hero: {
    headHeight: 316,
    subtitleGap: 11,
    introGap: 44,
    logoGap: 39,
  },
  tagsGap: 40,
  cta: {
    subtitleGap: 64,
    background: "/images/cases/case-cta-bg.webp",
  },
  intro: {
    width: 655,
    imageGap: 65,
    image: {
      w: 1325,
      h: 476,
    },
  },
  challenge: {
    width: 650,
    gap: 52,
    textGap: 26,
  },
  sections: {
    s1: {
      gap: 92,
    },
    s2: {
      gap: 103,
    },
    s3: {
      gap: 105,
    },
    s4: {
      gap: 140,
    },
  },
  parts: {
    s1p1: {
      width: 600,
      image: {
        w: 630,
        h: 345,
      },
    },
    s1p2: {
      gap: 79,
      width: 615,
      image: {
        w: 670,
        h: 345,
      },
    },
    s1p3: {
      gap: 86,
      width: 600,
      image: {
        w: 663,
        h: 345,
      },
    },
    s1p4: {
      gap: 82,
      width: 610,
      image: {
        w: 670,
        h: 345,
      },
    },
    s2p1: {
      gap: 36,
      width: 1260,
    },
    s2p2: {
      gap: 24,
    },
    s2p3: {
      gap: 24,
      width: 1040,
    },
    s3p1: {
      gap: 40,
      width: 1260,
    },
    s4p1: {
      gap: 37,
      width: 1260,
    },
  },
};
