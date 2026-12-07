import type { StaticCase } from "./types";

const img = (name: string) => `/images/cases/bioport-${name}.webp`;

/** Maquettes « Cas 6 _ Bioport », « details » et « CTA Final ». Lien de la page créée : URL à fournir. */
export const bioport: StaticCase = {
  name: "Bioport",
  seo: {
    title: "Bioport : développer une logistique engagée | Héroïstes",
    description:
      "Immersion terrain, conseil au dirigeant et prospection multicanale : 400 contacts activés et des rendez-vous chaque mois pour Bioport, entreprise d’insertion.",
  },
  hero: {
    background: img("hero"),
    logo: { src: "/images/cases/bioport-logo.png", alt: "Bioport", w: 217, h: 105 },
    subtitle: ["Développer les opportunités", "commerciales d’une logistique engagée"],
    intro:
      "Chez Bioport, l’activité logistique contribue à l’insertion professionnelle. Une mission qui a particulièrement motivé notre engagement : accompagner son développement commercial, c’est soutenir une entreprise dont la croissance porte aussi une utilité sociale. Héroïstes a travaillé aux côtés de la direction et des équipes pour structurer l’offre, identifier les bons décideurs et déployer une prospection jusqu’au rendez-vous.\n\n**Immersion terrain · Conseil au dirigeant · Marketing de l’offre · Prospection multicanale**",
    top: 165,
    bottom: 54,
    headHeight: 339,
    introGap: 32,
    introWidth: 690,
  },
  tagsGap: 76,
  endGap: 132,
  results: {
    title: ["RSE, business", "et logistique"],
    stats: [
      { value: 400, suffix: "+", text: "**contacts sélectionnés**\net activés." },
      { value: 8, text: "**8 mois**\nd’accompagnement" },
      { value: 3, text: "**RDVs**\nmensuels" },
    ],
    statSize: 94,
    barWidth: 721,
    summary: "Des outils, des méthodes\net une stratégie",
    background: "/images/cases/case-results-bg.webp",
    place: { height: 768, titleSize: 92, titleLine: 108, title: 273, bar: 529, side: 254, summary: 510 },
  },
  intro: {
    title: ["Une performance logistique qui", "soutient des parcours humains"],
    text: "Bioport Insertion associe prestations logistiques et accompagnement vers l’emploi. Agréée comme entreprise d’insertion depuis 1999, elle fait de l’activité économique un support de développement des compétences et d’inclusion.\nPour les entreprises clientes, la proposition réunit une réponse opérationnelle à leurs besoins logistiques et une contribution concrète à leur démarche RSE.\nCette articulation a donné un sens particulier à notre mission.\n\nNous souhaitions mettre nos compétences commerciales et digitales au service d’un organisme dont l’activité conjugue développement économique et engagement social.",
    width: 645,
    imageGap: 66,
    image: { src: img("intro"), alt: "Équipe logistique dans un entrepôt, photo en noir et blanc", w: 1325, h: 476 },
  },
  challenge: {
    lead: "Rendre cette proposition visible et pertinente pour de nouveaux clients, en reliant leurs besoins aux capacités de Bioport.",
    leadWidth: 510,
    gap: 44,
  },
  sections: [
    {
      title: ["Commencer par le", "terrain pour", "comprendre ce que l’on", "va commercialiser"],
      gap: 96,
      parts: [
        {
          type: "text",
          gap: 73,
          width: 1335,
          text: "L’accompagnement a débuté par une immersion auprès des équipes et des visites des sites.\nComprendre l’organisation, les prestations, les contraintes et les réalités de l’insertion était indispensable pour construire un discours juste.\nCette proximité a permis d’ancrer la démarche commerciale dans le fonctionnement de Bioport et d’identifier les situations dans lesquelles son offre pouvait répondre à un besoin.\nDix réunions de cadrage avec les équipes ont complété ce travail préparatoire.",
        },
      ],
    },
    {
      title: ["Accompagner le", "dirigeant dans les choix", "de développement"],
      gap: 104,
      parts: [
        {
          type: "row",
          gap: 80,
          side: "right",
          width: 590,
          image: { src: img("equipe"), alt: "L’équipe de Bioport devant l’entrée d’un entrepôt", w: 630, h: 345 },
          text: "La mission a été copilotée avec Nicolas Petit, directeur général de Bioport, en lien avec la direction des opérations et les équipes.\nCet accompagnement direct permettait de relier les ambitions de développement aux réalités opérationnelles : quels marchés approcher, quelles prestations mettre en avant et quels interlocuteurs cibler.\nHéroïstes intervenait ainsi sur la réflexion stratégique et sa mise en œuvre commerciale, avec un reporting hebdomadaire pour partager l’avancement et orienter les actions.",
        },
      ],
    },
    {
      title: ["Une méthode structurée", "avant les premiers", "contacts"],
      gap: 99,
      parts: [
        {
          type: "row",
          gap: 92,
          side: "right",
          width: 590,
          image: { src: img("offre"), alt: "Un logisticien consulte une tablette devant un camion", w: 630, h: 345 },
          title: ["Cartographier l’offre et ses", "débouchés"],
          text: "Nous avons analysé les prestations de Bioport, notamment le stockage, l’externalisation logistique et la gestion des retours.\nCe travail a permis de rapprocher l’offre des enjeux des entreprises ciblées : capacité d’entreposage, organisation des flux, flexibilité et engagements RSE.\nLa dimension sociale venait enrichir une proposition opérationnelle clairement présentée.",
        },
        {
          type: "row",
          gap: 79,
          side: "left",
          width: 610,
          image: { src: img("entrepots"), alt: "Entrepôt logistique vu de l’extérieur", w: 670, h: 345 },
          title: ["Segmenter les entreprises et", "comprendre les décideurs"],
          text: "La prospection a été concentrée sur les zones de Saint-Quentin-Fallavier et de Lyon–Saint-Exupéry.\nPlus de 400 contacts ont été sélectionnés manuellement, avec une attention portée aux dirigeants, aux directions logistiques et supply chain ainsi qu’aux responsables industriels.\nLa segmentation et le travail sur les personas ont permis d’adapter l’approche au contexte et aux responsabilités de chaque interlocuteur.",
        },
        {
          type: "row",
          gap: 79,
          side: "right",
          width: 580,
          image: { src: img("pitch"), alt: "Une personne prend des notes devant des cartons", w: 630, h: 345 },
          title: ["Structurer le pitch et la présentation", "de l’offre"],
          text: "Nous avons travaillé l’argumentaire commercial pour expliquer les prestations, leur pertinence et les raisons d’engager une discussion.\nL’objectif : permettre au décideur de reconnaître une réponse possible à ses enjeux, puis d’accepter un échange pour approfondir son besoin.",
        },
      ],
    },
    {
      title: ["Une page web pour", "prolonger la", "conversation"],
      gap: 113,
      parts: [
        {
          type: "text",
          gap: 39,
          width: 1260,
          text: "Héroïstes a conçu la page « Bioport Discutons » pour présenter l’offre, son ancrage territorial et sa dimension sociale.\nElle constitue un support commun aux actions commerciales : le prospect peut y découvrir les prestations et demander une étude personnalisée.",
        },
        {
          type: "wide",
          gap: 63,
          image: { src: img("page"), alt: "Un conducteur de camion devant son véhicule, photo en noir et blanc", w: 1325, h: 476 },
          link: { label: "Découvrir la page créée pour Bioport", href: "https://discutons.bioport-logistique.com/" },
        },
      ],
    },
    {
      title: ["Une prospection", "multicanale, jusqu’au", "rendez-vous"],
      gap: 145,
      parts: [
        {
          type: "text",
          gap: 51,
          width: 1260,
          text: "Le dispositif associait séquences LinkedIn, emails automatisés et appels téléphoniques.\nTrois axes ont été mobilisés : une campagne territoriale, l’activation de contacts issus de l’écosystème de Bioport et le réseau du directeur général.\nLe profil LinkedIn de Nicolas Petit a également été optimisé et activé pour soutenir sa visibilité auprès des décideurs.\n\n**L’approche directe reliait ainsi les bons comptes, un message contextualisé et plusieurs occasions d’engager la discussion.**",
        },
      ],
    },
    {
      title: ["Un suivi partagé pour", "faire progresser la", "démarche"],
      gap: 145,
      parts: [
        {
          type: "text",
          gap: 39,
          width: 1285,
          text: "Un tableau de bord permettait de suivre les ouvertures, les réponses et les rendez-vous obtenus. Le reporting hebdomadaire auprès du directeur général donnait un cadre commun à l’analyse et aux ajustements.\n\nCette organisation maintenait une continuité entre ciblage, activation et suivi des opportunités.\n\nL’accompagnement, mené sur huit mois, associait ainsi travail de fond, présence opérationnelle et échanges avec la direction.",
        },
      ],
    },
    {
      title: ["Les premiers résultats", "documentés"],
      gap: 117,
      parts: [
        {
          type: "row",
          gap: 60,
          side: "right",
          width: 650,
          image: { src: img("resultats"), alt: "Deux responsables échangent dans un entrepôt", w: 630, h: 345 },
          text: "Le point d’étape de mars 2026 faisait état de :\n\n• **Plus de 400 contacts sélectionnés et activés.**\n• **Trois prospects en rendez-vous physiques par mois dès lancement opérationnel.**\n• **Un pipeline structuré et un dispositif de suivi partagé.**\n\nCes éléments documentent les premiers effets de la démarche.\nLe bilan consolidé de la mission permettra de compléter les volumes de rendez-vous et leur transformation commerciale.",
        },
      ],
    },
    {
      title: ["Relier développement", "commercial et mission", "sociale"],
      gap: 100,
      parts: [
        {
          type: "text",
          gap: 75,
          width: 650,
          text: "Cette collaboration illustre notre approche du business development : comprendre l’entreprise sur le terrain, travailler avec son dirigeant et construire une démarche adaptée à son contexte.\nPour Bioport, cette exigence prend une dimension supplémentaire : contribuer au développement d’une activité qui soutient l’insertion professionnelle.\n\n**Un accompagnement qui relie compréhension de l’offre, engagement des équipes et ouverture de nouvelles relations commerciales.**",
        },
      ],
    },
  ],
  cta: {
    title: [
      [{ text: "Vous souhaitez structurer votre" }],
      [{ text: "développement commercial", accent: true }, { text: " ?" }],
    ],
    subtitle: [
      "Héroïstes accompagne les dirigeants et leurs équipes, de la clarification de l’offre à la prospection et à la prise de rendez-vous.",
    ],
    subtitleGap: 71,
    button: { label: "Parlons de vos objectifs d’acquisition", href: "#contact" },
    background: "/images/cases/case-cta-bg.webp",
  },
};
