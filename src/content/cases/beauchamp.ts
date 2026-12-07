import type { CaseExtras } from "./types";

/** Maquettes « Cas 3 _ Beauchamp Intro » et « Beauchamp CTA Final » (textes transcrits tels quels). */
export const beauchamp: CaseExtras = {
  // Espacements des chapitres calés sur la maquette « Cas 2 _ Beauchamp détails » (px à 1920)
  chapters: [
    { gap: 94, colsGap: 79, imageGap: 10, blockGap: 45, blockWidths: [620, 580] },
    { gap: 110, blockGap: 47 },
    { gap: 172, colsGap: 88 },
  ],
  tagsGap: 95,
  endGap: 150,
  results: {
    title: ["Les", "résultats"],
    stats: [
      { value: 70, suffix: "+", text: "**leads**\npar mois" },
      { value: 52, text: "**réunions**\nde pilotage" },
      { value: 12, text: "**campagnes différentes**\nmatières / solutions / métiers" },
    ],
    statSize: 94,
    barWidth: 721,
    summary: "Accompagnement transverse et annuel",
    background: "/images/cases/case-results-bg.webp",
    place: { height: 597, title: 101, bar: 424, side: 138, textShift: -16, left: 994, cols: [296, 247], summary: 383 },
  },
  cta: {
    title: [
      [{ text: "Votre " }, { text: "expertise", accent: true }, { text: " mérite de devenir" }],
      [{ text: "un levier d’acquisition" }],
    ],
    subtitle: [
      "Héroïstes vous aide à traduire vos savoir-faire en contenus, en parcours et en",
      "campagnes capables de soutenir votre développement commercial.",
    ],
    button: { label: "Parlons de vos objectifs d’acquisition", href: "#contact" },
    background: "/images/cases/case-cta-bg.webp",
  },
};
