import type { StaticCase } from "./types";

const img = (name: string) => `/images/cases/isotac-${name}.jpg`;

/** Maquettes « Cas 7 _ Isotac », « details » et « CTA Final ». Vidéo : seule la vignette est fournie. */
export const isotac: StaticCase = {
  name: "Isotac",
  seo: {
    title: "Isotac : un lead sur deux devient client | Héroïstes",
    description:
      "Campagnes SEA, vidéos et refonte du site : comment Héroïstes aide Isotac, spécialiste des isolants techniques, à transformer un lead sur deux en client.",
  },
  hero: {
    background: img("hero"),
    logo: { src: "/images/cases/isotac-logo.png", alt: "Isotac", w: 225, h: 41 },
    logoGap: 30,
    subtitle: ["Transformer une expertise de niche en", "développement commercial durable"],
    intro:
      "Sur un marché industriel spécialisé, la pertinence des contacts fait la différence. Héroïstes accompagne Isotac dans son acquisition digitale, sa communication et la refonte de son site, avec un résultat commercial concret : un lead sur deux se transforme en client.",
  },
  tagsGap: 42,
  endGap: 202,
  results: {
    title: ["Optimiser", "l’acquisition sur", "un marché de niche"],
    stats: [
      { label: "1 lead", labelLine2: "sur 2", text: "**converti en client**" },
      { text: "**Des campagnes SEA\ntoute l’année**" },
      { text: "**Un accompagnement\nglobal**" },
    ],
    statSize: 94,
    barWidth: 721,
    background: "/images/cases/case-results-bg.jpg",
    place: { height: 768, titleSize: 65, titleLine: 77, title: 215, bar: 477, side: 257, textShift: 10, cols: [380, 306] },
  },
  intro: {
    title: ["Une expertise technique à", "connecter aux bons projets"],
    text: "Isotac travaille et découpe des matières destinées à répondre à des besoins industriels d’isolation électrique et d’étanchéité.\nSur ces marchés de niche, les demandes sont spécifiques. Pour générer des opportunités pertinentes, la communication doit permettre aux professionnels de reconnaître une expertise adaptée à leur besoin.",
    width: 655,
    imageGap: 2,
    image: { src: img("intro"), alt: "Un technicien contrôle une pièce isolante au pied à coulisse, photo en noir et blanc", w: 1325, h: 476 },
  },
  challenge: {
    lead: "Faire de l’acquisition un levier de conquête durable",
    width: 640,
    gap: 44,
    textGap: 26,
    text: "Héroïstes accompagne Isotac pour développer les prises de contact et soutenir le travail des commerciaux.\nLa démarche porte sur deux horizons complémentaires : faire émerger de premières commandes et ouvrir des relations susceptibles de se poursuivre dans le temps.\nUne demande pertinente peut ainsi représenter davantage qu’une vente ponctuelle : elle permet à Isotac d’entrer en relation avec une entreprise qui pourra solliciter à nouveau son savoir-faire.",
  },
  sections: [
    {
      gap: 124,
      parts: [
        {
          type: "row",
          side: "right",
          width: 592,
          image: { src: img("clients"), alt: "Poignée de main entre un client et un commercial dans l’atelier", w: 630, h: 345 },
          title: ["Un lead sur deux transformé en client"],
          text: "**Environ un lead apporté sur deux se convertit en client grâce au travail des équipes commerciales d’Isotac.**\n\nCe résultat relie directement l’acquisition digitale au développement de l’entreprise. Les contacts générés enrichissent les opportunités commerciales et contribuent à élargir le portefeuille clients.\nCes premières commandes ouvrent également la possibilité de collaborations récurrentes, en fonction des besoins futurs des nouveaux clients.\nLe digital participe ainsi à un enjeu central pour une entreprise industrielle spécialisée : renouveler ses relations commerciales et créer les conditions d’une activité durable.",
        },
        {
          type: "row",
          gap: 79,
          side: "left",
          width: 610,
          image: { src: img("video"), alt: "Extrait d’une vidéo : une main découpe une matière au scalpel", w: 670, h: 345 },
          title: ["Des vidéos pour rendre", "le savoir-faire visible"],
          text: "L’accompagnement d’Héroïstes comprend également la réalisation de vidéos destinées aux salons et au futur site internet.\nCes contenus donnent à voir l’activité d’Isotac et soutiennent la présentation de son expertise auprès des prospects.\nIls créent une continuité entre la découverte de l’entreprise sur un événement professionnel et sa présentation en ligne.",
        },
        {
          type: "row",
          gap: 79,
          side: "right",
          width: 570,
          image: { src: img("site"), alt: "Le futur site d’Isotac affiché sur un ordinateur portable, dans l’atelier", w: 630, h: 345 },
          title: ["Une refonte web pour prolonger", "l’accompagnement"],
          text: "Héroïstes accompagne actuellement la refonte du site internet d’Isotac.\nCe chantier s’inscrit dans la continuité du travail d’acquisition et de communication : faire évoluer la présentation de l’entreprise et donner une place aux contenus produits pour valoriser son savoir-faire.\n\n**Acquisition, vidéo et site internet forment les composantes d’un même accompagnement au service du développement commercial.**",
        },
        {
          type: "row",
          gap: 79,
          side: "left",
          width: 605,
          image: { src: img("equipe"), alt: "Trois personnes en réunion autour de plans et d’échantillons", w: 670, h: 345 },
          title: ["Relier les ventes traditionnelles", "et l’acquisition digitale"],
          text: "La collaboration avec Isotac associe activation commerciale et évolution des supports de communication.\nLes campagnes SEA font émerger des contacts. Les commerciaux transforment ces échanges en premières commandes. Les vidéos et la refonte du site soutiennent la présentation de l’entreprise et de son expertise.\nCette complémentarité permet d’aborder le digital comme un ensemble : attirer les bons interlocuteurs, rendre l’offre compréhensible et accompagner la construction de nouvelles relations clients.",
        },
      ],
    },
    {
      title: ["Une approche pour les", "industriels positionnés", "sur des marchés", "spécialisés"],
      gap: 105,
      parts: [
        {
          type: "text",
          gap: 58,
          width: 640,
          text: "Le cas Isotac illustre le potentiel d’une acquisition ciblée sur un marché de niche.\nPour une entreprise disposant d’un savoir-faire technique, le développement commercial repose sur la capacité à rencontrer des besoins précis et à démontrer sa pertinence.\nHéroïstes accompagne cette rencontre en articulant stratégie digitale, acquisition et contenus autour de l’expertise de ses clients.",
        },
      ],
    },
  ],
  cta: {
    title: [
      [{ text: "Votre savoir-faire mérite de " }, { text: "nouvelles", accent: true }],
      [{ text: "opportunités commerciales", accent: true }],
    ],
    subtitle: [
      "Vous souhaitez développer votre portefeuille clients et mieux valoriser une expertise industrielle spécialisée ?",
      "Héroïstes vous accompagne dans l’acquisition, la communication et l’évolution de vos outils digitaux.",
    ],
    subtitleGap: 64,
    button: { label: "Parlons de votre stratégie d’acquisition B2B", href: "#contact" },
    background: "/images/cases/case-cta-bg.jpg",
  },
};
