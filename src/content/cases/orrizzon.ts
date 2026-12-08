import type { CaseLayout } from "./types";

/** Maquettes « Cas 8 _ Orrizzon », « détails » et « CTA Final ». Lien du site : URL à fournir. Réglages au pixel près (px à 1920) ; le contenu est dans Sanity. */
export const orrizzon: CaseLayout = {
  hero: {
    headHeight: 329,
    introGap: 61,
    logoGap: 30,
  },
  tagsGap: 39,
  endGap: 233,
  cta: {
    titleTop: 222,
    subtitleGap: 102,
    background: "/images/cases/case-cta-bg.webp",
  },
  intro: {
    width: 645,
    imageGap: 42,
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
      gap: 87,
    },
    s2: {
      gap: 133,
    },
    s3: {
      gap: 105,
    },
    s4: {
      gap: 122,
    },
    s5: {
      gap: 110,
    },
  },
  parts: {
    s1p1: {
      gap: 79,
      width: 575,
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
    s2p1: {
      gap: 19,
      width: 580,
      image: {
        w: 635,
        h: 382,
      },
    },
    s3p1: {
      gap: 68,
      width: 580,
      image: {
        w: 635,
        h: 382,
      },
    },
    s4p1: {
      gap: 40,
      width: 1260,
    },
    s4p2: {
      gap: 24,
    },
    s4p3: {
      gap: 24,
      width: 1260,
    },
    s5p1: {
      gap: 40,
      width: 1260,
    },
  },
};
