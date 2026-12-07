import type { StaticCase } from "./types";

const img = (name: string) => `/images/cases/peektoria-${name}.webp`;

/** Maquettes « Cas 9 _ Peektoria », « details » et « CTA Final ». */
export const peektoria: StaticCase = {
  name: "Peektoria",
  seo: {
    title: "Peektoria : clarifier l’offre avant d’acquérir | Héroïstes",
    description:
      "Plateforme de marque, architecture de l’offre et refonte du site : Héroïstes pose avec Peektoria, acteur de l’e-santé, les fondations de son acquisition.",
  },
  hero: {
    background: img("hero"),
    logo: { src: "/images/cases/peektoria-logo.png", alt: "Peektoria, detect to preserve", w: 286, h: 51 },
    logoGap: 39,
    subtitle: ["Clarifier l’offre pour construire", "une stratégie digitale au service", "de l’acquisition"],
    intro:
      "Avant d’attirer de nouveaux prospects, il faut leur permettre de comprendre l’offre. Peektoria a confié à Héroïstes un accompagnement qui relie positionnement, architecture de l’offre et refonte du site internet. Une démarche stratégique pour adapter le discours aux différents décideurs et préparer les parcours de prise de contact.\n\n**Plateforme de marque · Compréhension des publics · Structuration de l’offre · Stratégie digitale**",
    headHeight: 316,
    subtitleGap: 11,
    introGap: 44,
  },
  tagsGap: 40,
  intro: {
    title: ["Le point de départ : une offre", "spécialisée, plusieurs lectures possibles"],
    text: "Peektoria évolue dans un environnement où plusieurs interlocuteurs participent à la compréhension et à l’adoption de sa solution Periodetect.\nDirections d’établissements, responsables de services, diabétologues et dentistes abordent l’offre avec des responsabilités et des attentes différentes. La présentation doit leur permettre d’identifier ce que propose Peektoria, la place de Periodetect et les raisons d’engager un échange.\n\n**Notre enjeu : organiser cette complexité pour construire une proposition claire et des parcours digitaux pertinents.**",
    width: 655,
    imageGap: 65,
    image: { src: img("intro"), alt: "Une soignante présente une radiographie dentaire à un patient, photo en noir et blanc", w: 1325, h: 476 },
  },
  challenge: {
    lead: "Partir de l’offre et des publics pour construire le dispositif",
    width: 650,
    gap: 52,
    textGap: 26,
    text: "La mission dépasse la refonte graphique d’un site. Elle commence par un travail sur les fondations du discours et leur rôle dans le développement de Peektoria.\nHéroïstes articule l’accompagnement autour d’une progression : comprendre l’offre, consolider le positionnement, hiérarchiser les messages et les traduire dans les parcours web.\nChaque étape prépare la suivante, avec une même ambition : aider les bons interlocuteurs à comprendre la proposition et à poursuivre la discussion.",
  },
  sections: [
    {
      gap: 92,
      parts: [
        {
          type: "row",
          side: "right",
          width: 600,
          image: { src: img("publics"), alt: "Un médecin échange avec un patient à l’hôpital", w: 630, h: 345 },
          title: ["1. Comprendre l’offre et les contextes", "de décision"],
          text: "Le premier travail consiste à clarifier ce que l’entreprise doit expliquer et à qui elle s’adresse.\nAutour de Peektoria et de Periodetect, nous avons travaillé la présentation de l’offre pour identifier les informations essentielles et leur articulation.\nCette réflexion prend en compte les différentes lectures du projet : vision d’ensemble pour une direction, organisation pour un responsable de service, usages professionnels pour les praticiens.\n\n**La compréhension des publics guide la façon de présenter l’offre.**",
        },
        {
          type: "row",
          gap: 79,
          side: "left",
          width: 615,
          image: { src: img("plateforme"), alt: "Équipe soignante en réunion devant un schéma de parcours", w: 670, h: 345 },
          title: ["2. Consolider une plateforme", "de marque commune"],
          text: "Héroïstes a retravaillé le positionnement et la plateforme de marque de Peektoria pour établir un cadre partagé.\nCe socle permet de consolider la posture, de préciser la proposition et de donner une cohérence aux prises de parole.\nIl sert de référence pour le discours marketing et la refonte du site :\nles messages peuvent être adaptés à chaque interlocuteur tout en conservant une identité et une direction communes.",
        },
        {
          type: "row",
          gap: 86,
          side: "right",
          width: 600,
          image: { src: img("offre"), alt: "Schéma : de l’hôpital à la prise en charge dentaire, avec Peektoria au centre", w: 663, h: 345 },
          title: ["3. Structurer l’offre et hiérarchiser", "les messages"],
          text: "Le travail d’architecture de l’offre clarifie l’articulation entre Peektoria et Periodetect.\nL’objectif est de permettre à un visiteur de comprendre rapidement qui porte la proposition, ce que fait la solution et en quoi elle le concerne.\nLa hiérarchie du discours organise ensuite la découverte : présenter l’essentiel, apporter les explications nécessaires, puis proposer une prochaine étape.\nCette structure prépare un parcours où la compréhension soutient la prise de contact.",
        },
        {
          type: "row",
          gap: 82,
          side: "left",
          width: 610,
          image: { src: img("site"), alt: "Le site de Peektoria sur ordinateur, tablette et téléphone", w: 670, h: 345 },
          title: ["4. Traduire la stratégie dans la", "refonte du site"],
          text: "La refonte du site internet donne une traduction concrète au travail stratégique.\nL’organisation des contenus et des parcours s’appuie sur le positionnement et les besoins des différents publics.\nLe site doit permettre à chacun de trouver ses repères, d’approfondir la proposition et d’identifier comment échanger avec Peektoria.\n**Le site devient un outil de présentation et de mise en relation, conçu à partir des enjeux marketing de l’entreprise.**",
        },
      ],
    },
    {
      title: ["Une logique d’acquisition", "construite en amont de", "la prise de contact"],
      gap: 103,
      parts: [
        {
          type: "text",
          gap: 36,
          width: 1260,
          text: "La stratégie d’acquisition commence par la capacité du dispositif à accueillir et à convaincre les publics visés.\nPour Peektoria, cela suppose de relier quatre éléments :",
        },
        {
          type: "bullets",
          gap: 24,
          items: [
            "**Le public adressé**, pour comprendre son contexte.",
            "**La proposition présentée**, pour expliciter sa pertinence.",
            "**Les informations disponibles**, pour accompagner la réflexion.",
            "**La prochaine étape**, pour faciliter l’entrée en relation.",
          ],
        },
        {
          type: "text",
          gap: 24,
          width: 1040,
          text: "Le travail mené pose ces fondations. Il prépare une présence digitale capable de soutenir les futures actions de visibilité et d’acquisition, avec une proposition cohérente d’un point de contact à l’autre.",
        },
      ],
    },
    {
      title: ["Un accompagnement qui", "relie stratégie et mise en", "œuvre"],
      gap: 105,
      parts: [
        {
          type: "text",
          gap: 40,
          width: 1260,
          text: "Plateforme de marque, architecture de l’offre, discours marketing et site internet sont travaillés dans une même continuité.\nCette approche permet de garder un fil commun entre la réflexion initiale et les choix de réalisation. La refonte s’appuie sur des objectifs de communication définis ; les messages trouvent leur application dans les pages et les parcours.\n\n**Héroïstes accompagne ainsi Peektoria de la clarification de son offre à sa traduction digitale.**",
        },
      ],
    },
    {
      title: ["Les avancées :"],
      subtitle: ["Un socle stratégique pour", "accompagner le développement"],
      gap: 140,
      parts: [
        {
          type: "text",
          gap: 37,
          width: 1260,
          text: "Le travail a permis de retravailler le positionnement, de consolider la plateforme de marque et de structurer la présentation de Peektoria et de Periodetect.\nCes fondations guident aujourd’hui la refonte du site.\nLe projet étant en cours, aucun résultat d’acquisition n’est encore présenté. L’enjeu de cette étape est de construire un dispositif clair et cohérent sur lequel appuyer le développement digital.",
        },
      ],
    },
  ],
  cta: {
    title: [
      [{ text: "Votre acquisition commence-t-elle par" }],
      [{ text: "une " }, { text: "offre suffisamment claire", accent: true }, { text: " ?" }],
    ],
    subtitle: [
      "Lorsque plusieurs publics interviennent dans la décision, la compréhension de l’offre devient un enjeu commercial.",
      "Héroïstes vous accompagne pour relier positionnement, discours et parcours digitaux à vos objectifs de développement.",
    ],
    subtitleGap: 64,
    button: { label: "Parlons de votre stratégie digitale et d’acquisition", href: "#contact" },
    background: "/images/cases/case-cta-bg.webp",
  },
};
