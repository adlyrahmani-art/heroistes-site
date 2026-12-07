import type { CaseExtras } from "./types";

/** Maquettes « Cas 2 _ Carpigiani Intro » et « Carpigiani CTA Final » (textes transcrits tels quels). */
export const carpigiani: CaseExtras = {
  // Espacements des chapitres calés sur la maquette « Cas 2 _ Carpigiani détails » (px à 1920)
  chapters: [
    {
      gap: 130,
      colsGap: 79,
      imageGap: 10,
      blockGap: 58,
      image: {
        src: "/images/cases/carpigiani-video.webp",
        video: "/videos/carpigiani.mp4",
        alt: "la maison Nardone et Carpigiani, une histoire de famille",
        w: 655,
        h: 369,
      },
    },
    {
      gap: 92,
      colsGap: 83,
      blockGap: 49,
      blockWidths: [610, 565],
      image: {
        src: "/images/cases/carpigiani-hub.webp",
        alt: "Le hub des offres Carpigiani sur ordinateur, tablette et téléphone",
        w: 663,
        h: 476,
      },
    },
    { gap: 130, colsGap: 35 },
  ],
  tagsGap: 71,
  endGap: 143,
  challenge: {
    width: 675,
    text: "Le lancement de saison constitue un moment stratégique pour présenter les machines, valoriser les promotions et faire émerger des projets d’achat.\nLa mission d’Héroïstes : construire un dispositif capable d’attirer les professionnels ciblés, de les orienter vers les équipements adaptés et de maintenir le contact jusqu’à la vente.\n\nNous avons articulé la campagne autour d’un parcours complet : **capter l’attention, faciliter le choix et accompagner la décision.**",
  },
  results: {
    title: ["Les", "résultats"],
    subtitle: "Après six mois de campagne",
    stats: [
      { value: 700, suffix: "+", text: "**leads uniques**\ngénérés" },
      { value: 200, suffix: "+", text: "**téléchargements**\nde catalogues." },
      { value: 30, suffix: "%", text: "**du new business généré**\npar les campagnes." },
    ],
    statSize: 94,
    barWidth: 721,
    summary:
      "À l’issue de ces six mois, Carpigiani France a renouvelé sa confiance à Héroïstes en lui confiant ses campagnes de fin d’année ainsi que l’ensemble de son dispositif digital pour 2027.",
    background: "/images/cases/case-results-bg.webp",
  },
  cta: {
    title: [
      [{ text: "Vos " }, { text: "campagnes", accent: true }, { text: " doivent alimenter" }],
      [{ text: "votre activité commerciale ?" }],
    ],
    subtitle: [
      "Héroïstes conçoit et pilote des dispositifs qui relient vos offres, vos audiences et",
      "vos équipes commerciales, du premier contact à la maturation des prospects.",
    ],
    button: { label: "Parlons de vos objectifs d’acquisition", href: "#contact" },
    background: "/images/cases/case-cta-bg.webp",
  },
};
