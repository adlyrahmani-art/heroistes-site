import type { StaticCase } from "./types";

const img = (name: string) => `/images/cases/arkolia-${name}.webp`;

/** Maquettes « Cas 5 _ Arkolia », « details » et « CTA Final ». Liens des quatre parcours : URL à fournir. */
export const arkolia: StaticCase = {
  name: "Arkolia",
  seo: {
    title: "Arkolia : une acquisition ciblée pour le photovoltaïque | Héroïstes",
    description:
      "Quatre parcours sectoriels, des campagnes SEA pilotées chaque jour et une trentaine de leads par mois : le dispositif d’acquisition d’Arkolia par Héroïstes.",
  },
  hero: {
    background: img("hero"),
    logo: { src: "/images/cases/arkolia-logo.png", alt: "Arkolia", w: 210, h: 54 },
    logoGap: 56,
    subtitle: ["Une acquisition ciblée au service", "de projets à forte valeur"],
    intro:
      "Sur le marché concurrentiel du photovoltaïque, attirer les bons interlocuteurs demande une compréhension fine de leurs projets. Héroïstes accompagne Arkolia avec un dispositif d’acquisition sectoriel, un pilotage quotidien des campagnes et une optimisation nourrie par les retours marketing et commerciaux.",
  },
  endGap: 137,
  results: {
    title: ["De l’énergie", "renouvelée pour des", "résultats concrets"],
    stats: [
      { prefix: "≈", value: 30, text: "**30 leads**\npar mois" },
      { value: 4, text: "**parcours**\nsectoriels" },
      { suffix: "+", text: "**Un accompagnement quotidien\net hebdomadaire**" },
    ],
    statSize: 94,
    barWidth: 721,
    background: "/images/cases/case-results-bg.webp",
    place: { height: 768, titleSize: 65, titleLine: 77, title: 215, bar: 527, side: 254, left: 996, cols: [311, 232] },
  },
  intro: {
    title: ["Une expertise énergétique,", "plusieurs marchés à convaincre"],
    text: "Arkolia développe des projets d’énergies renouvelables, notamment photovoltaïques. Ses interlocuteurs présentent des besoins et des contextes de décision différents : usages énergétiques d’un site industriel, activité d’une exploitation agricole, projet d’autoconsommation collective ou potentiel valorisation d’un terrain délaissé.\nPour accompagner son développement, le dispositif digital devait rendre l’offre pertinente pour chacun de ces publics et faciliter l’identification de projets permettant aux équipes commerciales de prendre le relais pour concrétiser le projet.\n\n**L’enjeu : traduire la diversité des marchés d’Arkolia en une acquisition précise et exploitable par ses équipes.**",
    width: 640,
    imageGap: 42,
    image: { src: img("intro"), alt: "Ombrières photovoltaïques sur un parking, photo en noir et blanc", w: 1325, h: 476 },
  },
  challenge: {
    lead: "Relier chaque public à une proposition adaptée",
    width: 620,
    gap: 44,
    text: "Dans un secteur fortement concurrentiel, marqué par l’évolution des modèles économiques du photovoltaïque, la précision du discours et des parcours joue un rôle central.\nLes projets adressés par Arkolia impliquent des décisions engageantes. La valeur d’un contact dépend de l’adéquation entre le besoin exprimé, la situation du prospect et les solutions que l’entreprise peut lui apporter.\nHéroïstes a construit le dispositif autour de cette exigence : contextualiser l’offre pour chaque marché, faciliter la prise de contact et affiner l’acquisition à partir des retours commerciaux.",
  },
  sections: [
    {
      title: ["Quatre parcours pour", "concrétiser la", "stratégie d’acquisition"],
      gap: 87,
      parts: [
        {
          type: "text",
          gap: 62,
          width: 1260,
          text: "Héroïstes a assuré la conception, le design, le développement et le déploiement de quatre landing pages, actuellement en ligne.\nChacune constitue un point d’entrée dédié pour les campagnes SEA. Ensemble, elles permettent de relier le ciblage publicitaire à un environnement correspondant au contexte du prospect.",
        },
        {
          type: "row",
          gap: 84,
          side: "right",
          width: 560,
          image: { src: img("industrie"), alt: "Page dédiée à l’industrie et au tertiaire", w: 630, h: 345 },
          title: ["Industrie et tertiaire : adresser les", "besoins des entreprises"],
          text: "Ce parcours s’adresse aux entreprises industrielles et tertiaires qui envisagent un projet photovoltaïque. Il permet de contextualiser la proposition d’Arkolia et d’engager un échange autour de leurs besoins.",
          link: { label: "Découvrir le parcours industrie et tertiaire", href: "https://www.arkolia.pro/" },
        },
        {
          type: "row",
          gap: 79,
          side: "left",
          width: 580,
          image: { src: img("agrivoltaisme"), alt: "Page dédiée à l’agrivoltaïsme", w: 670, h: 354 },
          title: ["Agrivoltaïsme : inscrire le projet", "dans son contexte agricole"],
          text: "Une page spécifique permet d’adresser les acteurs agricoles concernés par l’agrivoltaïsme et de leur proposer un point d’entrée adapté à leur activité.",
          link: { label: "Découvrir le parcours agrivoltaïsme", href: "https://www.arkolia.pro/agrivoltaisme/" },
        },
        {
          type: "row",
          gap: 70,
          side: "right",
          width: 560,
          image: { src: img("autoconsommation"), alt: "Tableau de pilotage du parcours autoconsommation collective", w: 630, h: 345 },
          title: ["Autoconsommation collective :", "accompagner les projets locaux"],
          text: "Ce parcours est consacré à l’autoconsommation collective, notamment pour les collectivités locales. Il facilite l’expression d’un besoin et l’ouverture d’une discussion avec Arkolia.",
          link: { label: "Découvrir le parcours autoconsommation collective", href: "https://www.arkolia.pro/autoconsommation-collective/" },
        },
        {
          type: "row",
          gap: 79,
          side: "left",
          width: 610,
          image: { src: img("terrains"), alt: "Tableau de suivi des campagnes du parcours terrains délaissés", w: 670, h: 345 },
          title: ["Terrains délaissés : identifier les", "opportunités foncières"],
          text: "Cette page s’adresse aux propriétaires de terrains inutilisés et de friches industrielles. Elle ouvre un parcours de prise de contact pour étudier le potentiel du foncier, sous réserve de la faisabilité du projet.",
          link: { label: "Découvrir le parcours terrains délaissés", href: "https://www.arkolia.pro/terrain-delaisse/" },
        },
      ],
    },
    {
      title: ["Une méthode", "d’accompagnement", "qui relie acquisition", "et réalité commerciale"],
      gap: 140,
      parts: [
        {
          type: "text",
          gap: 51,
          width: 1260,
          text: "Le projet, engagé durant l’été, s’est prolongé avec le lancement des campagnes en septembre.\nDepuis, Héroïstes accompagne le dispositif selon deux rythmes complémentaires.",
        },
        {
          type: "grid",
          gap: 95,
          x: 631,
          width: 570,
          rowGap: 83,
          textGap: 14,
          blocks: [
            {
              title: ["Chaque jour :", "piloter les campagnes"],
              text: "Le suivi quotidien permet d’observer les performances, de repérer les ajustements nécessaires et de faire évoluer les campagnes.\nCette présence opérationnelle inscrit l’acquisition dans une démarche active, au-delà du lancement des pages et des investissements médias.",
            },
            {
              title: ["Chaque semaine : croiser les", "données avec les retours du client"],
              text: "Un échange hebdomadaire avec Arkolia permet de rapprocher les données marketing de la réalité des demandes reçues.\nLes retours des équipes marketing et commerciales éclairent la pertinence des contacts et leur adéquation avec les projets recherchés. Ils permettent de définir les priorités d’optimisation sur la base de situations concrètes.",
            },
          ],
        },
        {
          type: "grid",
          gap: 83,
          x: 631,
          width: 560,
          rowGap: 83,
          textGap: 14,
          blocks: [
            {
              title: ["Dans la durée : ajuster et réévaluer"],
              text: "Les enseignements issus de ces échanges alimentent les évolutions des campagnes et des parcours. Le suivi quotidien permet ensuite d’en observer les effets, avant un nouveau bilan partagé.",
            },
          ],
        },
        {
          type: "cycle",
          gap: 189,
          center: ["Amélioration", "continue"],
          note: "Cycle PDCA",
          steps: [
            { title: "Piloter", note: "Do · Mettre en œuvre" },
            { title: "Recueillir les retours", note: "Check · Vérifier" },
            { title: "Ajuster", note: "Act · Corriger" },
            { title: "Évaluer à nouveau", note: "Plan · Replanifier" },
          ],
        },
        {
          type: "text",
          gap: 145,
          center: true,
          text: "**Piloter → recueillir les retours → ajuster → évaluer à nouveau.**\n\nCette boucle améliore progressivement la compréhension des prospects et maintient l’acquisition au plus près des objectifs commerciaux d’Arkolia.",
        },
      ],
    },
    {
      title: ["Les résultats :", "environ 30 leads/ mois"],
      gap: 172,
      parts: [
        {
          type: "text",
          gap: 66,
          width: 655,
          text: "**Depuis le lancement des campagnes en septembre, le dispositif génère une trentaine de leads mensuels.**\n\nSur des projets à forte valeur, ce volume prend son sens à travers la pertinence des demandes et leur intérêt pour les équipes commerciales.\nLe travail d’optimisation se poursuit pour améliorer l’adéquation des contacts avec les projets recherchés. Le pilotage quotidien et les échanges hebdomadaires servent ainsi une même ambition : faire émerger des demandes qui méritent d’être approfondies commercialement et qui répondent aux nouveaux enjeux du business d’Arkolia.",
        },
      ],
    },
    {
      title: ["Une approche adaptée", "aux marchés industriels", "B2B"],
      gap: 148,
      parts: [
        {
          type: "text",
          gap: 75,
          width: 660,
          text: "Le cas Arkolia illustre une problématique commune à de nombreuses entreprises : commercialiser une expertise technique auprès de plusieurs publics, avec des décisions d’achat engageantes.\nÉnergie, équipements, matériaux ou services industriels : la méthode repose sur trois principes complémentaires.",
        },
        {
          type: "bullets",
          gap: 28,
          items: [
            "**Segmenter les publics** pour comprendre leurs contextes et leurs attentes.",
            "**Adapter les parcours** pour rendre la proposition pertinente.",
            "**Relier marketing et commerciaux** pour optimiser à partir de la qualité des demandes.",
          ],
        },
        {
          type: "text",
          gap: 28,
          width: 660,
          text: "Héroïstes coordonne ces dimensions pour faire de l’acquisition digitale un soutien au développement commercial.",
        },
      ],
    },
  ],
  cta: {
    title: [
      [{ text: "Vos offres s’adressent à " }, { text: "plusieurs", accent: true }],
      [{ text: "marchés", accent: true }, { text: " ?" }],
    ],
    subtitle: [
      "Vous souhaitez attirer des contacts pertinents et mieux relier vos campagnes aux besoins de vos commerciaux ?",
      "",
      "Héroïstes vous accompagne de la stratégie aux parcours digitaux, avec un pilotage continu au service de votre acquisition B2B.",
    ],
    button: { label: "Parlons de vos objectifs d’acquisition", href: "#contact" },
    background: "/images/cases/case-cta-bg.webp",
  },
};
