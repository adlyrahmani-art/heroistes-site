import type { StaticCase } from "./types";

const img = (name: string) => `/images/cases/orrizzon-${name}.webp`;

/** Maquettes « Cas 8 _ Orrizzon », « détails » et « CTA Final ». Lien du site : URL à fournir. */
export const orrizzon: StaticCase = {
  name: "Orrizzon",
  seo: {
    title: "Orrizzon : créer une marque, du nom au site | Héroïstes",
    description:
      "Naming, positionnement, identité et site internet : comment Héroïstes a créé Orrizzon, marque française de sourcing et de fabrication en Chine.",
  },
  hero: {
    background: img("hero"),
    logo: { src: "/images/cases/orrizzon-logo.png", alt: "Orrizzon, solutions de sourcing et fabrication sur-mesure", w: 236, h: 53 },
    logoGap: 30,
    subtitle: ["Créer une marque pour ouvrir de", "nouvelles perspectives commerciales"],
    intro:
      "**Comment donner une identité et une présence digitale à une nouvelle activité ? Pour une PME de la région grenobloise, Héroïstes a créé ORRIZZON : une marque française qui accompagne les entreprises françaises dans leurs projets de sourcing et de fabrication en Chine. Du nom au site internet, une démarche pour rendre l’offre identifiable, compréhensible et prête à être présentée au marché.**",
    headHeight: 329,
    introGap: 61,
  },
  tagsGap: 39,
  endGap: 233,
  intro: {
    title: ["Une présence en Chine, une proposition", "de valeur à rendre visible en France"],
    text: "À l’origine du projet, une capacité opérationnelle : accompagner les entreprises françaises grâce à un bureau en Chine et une relation directe avec les fabricants.\nCette présence permet de faciliter les échanges, de prendre en charge l’interface linguistique et de travailler au plus près des usines. Elle constitue un appui pour rechercher des conditions de fabrication, de prix et de délais adaptées aux projets.\nPour développer cette activité, il fallait lui donner une existence propre : un nom, une identité et une façon claire de présenter sa valeur aux PME françaises.\n\n**La mission d’Héroïstes : transformer une capacité de terrain en une proposition de marque lisible et commercialement exploitable.**",
    width: 645,
    imageGap: 42,
    image: { src: img("intro"), alt: "Contrôle qualité dans une usine, photo en noir et blanc", w: 1325, h: 476 },
  },
  challenge: {
    lead: "Créer une marque française qui fait le pont avec la Chine",
    width: 650,
    gap: 52,
    textGap: 26,
    text: "ORRIZZON s’adresse au marché français. La Chine représente le terrain d’intervention et de production ; les entreprises françaises sont les interlocuteurs à convaincre.\nLe positionnement devait donc rapprocher deux dimensions : la proximité d’un partenaire français et la capacité d’action d’une équipe présente en Chine.\nL’enjeu était de permettre aux dirigeants et aux responsables achats de comprendre rapidement le rôle d’ORRIZZON, les besoins auxquels la société répond et la façon d’engager un projet.",
  },
  sections: [
    {
      title: ["Poser les fondations", "de la marque"],
      gap: 87,
      parts: [
        {
          type: "row",
          gap: 79,
          side: "right",
          width: 575,
          image: { src: img("nom"), alt: "Carton de la marque Orrizzon devant une ville asiatique au crépuscule", w: 630, h: 345 },
          title: ["Créer un nom pour porter la nouvelle", "activité"],
          text: "Héroïstes a créé le nom ORRIZZON pour donner à l’activité une identité distincte et un point de départ commun à sa communication.\nLe naming constitue la première brique du dispositif : un nom autour duquel organiser le discours, l’identité graphique et la présence digitale.",
        },
        {
          type: "row",
          gap: 79,
          side: "left",
          width: 615,
          image: { src: img("posture"), alt: "Équipe en réunion de travail", w: 670, h: 345 },
          title: ["Consolider le positionnement", "et la posture"],
          text: "Nous avons travaillé les fondations du discours de marque : à qui ORRIZZON s’adresse, quelle est sa proposition et comment elle souhaite se présenter.\nCette réflexion a permis de structurer un positionnement autour d’une offre concrète : accompagner les entreprises françaises dans le sourcing et la fabrication en Chine, avec un interlocuteur en France et une présence sur place.\n\n**Un travail de clarification essentiel pour faire émerger une marque au-delà de la seule description de ses prestations.**",
        },
      ],
    },
    {
      title: ["Donner une expression", "visuelle à la nouvelle", "marque"],
      gap: 133,
      parts: [
        {
          type: "row",
          gap: 19,
          side: "right",
          width: 580,
          image: { src: img("identite"), alt: "Papeterie et carnet aux couleurs d’Orrizzon", w: 635, h: 382 },
          text: "Héroïstes a conçu le logo et la charte graphique d’ORRIZZON.\nCette identité donne une cohérence visuelle à la présentation de l’entreprise et fournit un cadre pour ses supports de communication.\nLe nom, le positionnement et l’identité ont ainsi été pensés dans une même continuité, pour installer une marque reconnaissable.",
        },
      ],
    },
    {
      title: ["Traduire la proposition", "dans un site internet"],
      gap: 105,
      parts: [
        {
          type: "row",
          gap: 68,
          side: "right",
          width: 580,
          image: { src: img("site"), alt: "Page d’accueil du site d’Orrizzon", w: 635, h: 382 },
          text: "Le travail de marque se prolonge dans un site qui présente l’activité et facilite la prise de contact.\nLa version de préproduction organise notamment l’offre autour de deux besoins : **identifier un fabricant en Chine et faire fabriquer ou adapter un produit sur mesure.**\nLa présence en Chine, l’accompagnement depuis la France et les étapes du projet apportent des repères aux visiteurs pour comprendre le fonctionnement de l’offre.\nLe site donne ainsi une traduction concrète au positionnement : ce que fait ORRIZZON, pour qui, et comment engager une première discussion.",
          link: { label: "Découvrir le site web" },
        },
      ],
    },
    {
      title: ["Les réalisations : une", "marque structurée,", "du nom au digital"],
      gap: 122,
      parts: [
        {
          type: "text",
          gap: 40,
          width: 1260,
          text: "L’accompagnement a permis de réunir les éléments nécessaires à la présentation de la nouvelle activité :",
        },
        {
          type: "bullets",
          gap: 24,
          items: [
            "Un nom de marque : **ORRIZZON**.",
            "Un positionnement et une posture consolidés.",
            "Un logo et une charte graphique.",
            "Un site internet décliné à partir de cette identité, actuellement visible en préproduction.",
          ],
        },
        {
          type: "text",
          gap: 24,
          width: 1260,
          text: "À ce stade, le résultat est la construction d’un ensemble cohérent pour soutenir le lancement.\nLes performances commerciales pourront être documentées après la mise en ligne et l’activation du dispositif.",
        },
      ],
    },
    {
      title: ["Une démarche pour les", "PME qui ouvrent un", "nouveau marché"],
      gap: 110,
      parts: [
        {
          type: "text",
          gap: 40,
          width: 1260,
          text: "Le projet ORRIZZON illustre une étape décisive dans le développement d’une entreprise : donner une forme claire à une nouvelle activité.\nCréer une marque demande de relier la réalité de l’offre, les attentes des clients et les outils qui permettront de les rencontrer.\nHéroïstes accompagne cette continuité, de la réflexion sur le positionnement jusqu’à sa traduction graphique et digitale.",
        },
      ],
    },
  ],
  cta: {
    title: [[{ text: "Vous lancez une " }, { text: "nouvelle activité", accent: true }, { text: " ?" }]],
    subtitle: ["Donnons-lui un positionnement clair, une identité et les outils pour rencontrer son marché."],
    titleTop: 222,
    subtitleGap: 102,
    button: { label: "Parlons de votre projet de marque", href: "#contact" },
    background: "/images/cases/case-cta-bg.webp",
  },
};
