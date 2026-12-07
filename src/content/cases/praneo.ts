import type { CaseExtras } from "./types";

/** Maquettes « Cas 1 _ Pranéo Intro » et « Praneo CTA Final » (textes transcrits tels quels). */
export const praneo: CaseExtras = {
  // Espacements des chapitres (maquette « Cas 1 _ Pranéo détails ») : seul l'écart entre les blocs du ch. 2 diffère
  chapters: [
    {
      blockTexts: [
        "**Héroïstes a construit une stratégie SEO couvrant les environnements professionnels et particuliers.**\nL’objectif : répondre aux recherches propres à chaque public, des besoins de gestion des praticiens à la découverte des spécialités du bien-être.\n\nNous avons accompagné les développements techniques pour faciliter l’exploration et l’indexation des sites par les moteurs de recherche, tout en travaillant la clarté et la structuration des contenus pour leur compréhension par les assistants IA.",
      ],
    },
    { blockGap: 84 },
  ],
  challenge: {
    text: "La priorité était de recruter des professionnels pour enrichir l’annuaire et leur faire découvrir la solution de gestion Pranéo. Cette première étape devait ensuite soutenir l’acquisition de particuliers et le développement des prises de rendez-vous.\n\nNous avons articulé la stratégie autour de cette progression : **consolider et marketer l’offre, attirer la demande et mesurer les conversions à chaque étape.**",
  },
  results: {
    title: ["Les", "premiers", "résultats"],
    stats: [
      { value: 30, suffix: "+", text: "**Contenus publiés au lancement,** complétés par une production mensuelle." },
      { value: 10, suffix: "+", text: "**Leads générés par jour** grâce aux campagnes d’acquisition." },
      { value: 100, text: "**Inscriptions par mois** sur la plateforme." },
    ],
    summary:
      "Au-delà de ces premiers volumes, Pranéo dispose d’un dispositif qui relie contenus, acquisition payante et mesure des conversions pour accompagner son développement.",
    background: "/images/cases/case-results-bg.webp",
  },
  cta: {
    title: [
      [{ text: "Vous " }, { text: "lancez une offre", accent: true }, { text: " qui doit" }],
      [{ text: "convaincre plusieurs publics ?" }],
    ],
    subtitle: [
      "Positionnement, visibilité, acquisition et mesure :",
      "Héroïstes vous aide à articuler ces leviers autour de vos priorités business",
    ],
    bar: true,
    text: "Un échange est nécessaire pour identifier vos publics prioritaires et les premières étapes de votre acquisition.",
    button: { label: "Parlons de votre lancement", href: "#contact" },
    background: "/images/cases/praneo-cta-bg.webp",
  },
};
