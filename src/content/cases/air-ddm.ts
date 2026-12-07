import type { StaticCase } from "./types";

const img = (name: string) => `/images/cases/air-ddm-${name}.webp`;

/** Maquettes « Cas 4 _ AIR DDM Intro », « détails » et « CTA Final ». */
export const airDdm: StaticCase = {
  name: "AIR DDM",
  seo: {
    title: "AIR DDM : ouvrir le dialogue avec les grands comptes | Héroïstes",
    description:
      "Ciblage, message, email, LinkedIn et appels : comment Héroïstes a aidé AIR DDM à obtenir des rendez-vous avec des décideurs de grands comptes.",
  },
  hero: {
    background: img("hero"),
    logo: { src: "/images/cases/air-ddm-logo.png", alt: "AIR DDM, data-driven marketing agency", w: 220, h: 67 },
    logoGap: 30,
    subtitle: ["Ouvrir le dialogue avec les décideurs", "des grands comptes"],
    intro:
      "**Comment obtenir l’attention de décideurs difficiles à atteindre ? AIR DDM a confié à Héroïstes un accompagnement de développement commercial mené directement avec son dirigeant. De la compréhension de l’offre à la prise de rendez-vous, nous avons construit une approche ciblée pour créer des occasions de dialogue auprès de grands comptes.**",
  },
  endGap: 200,
  results: {
    title: ["Captez l’attention,", "ouvrir les discussions"],
    stats: [],
    statement: "Des rendez-vous\navec de grands comptes",
    barWidth: 799,
    background: "/images/cases/case-results-bg.webp",
    place: { height: 597, titleSize: 65, titleLine: 77, title: 173, bar: 365, side: 220, left: 1009 },
  },
  intro: {
    title: ["Une expertise à connecter aux bons", "interlocuteurs"],
    text: "AIR DDM accompagne les entreprises industrielles et les réseaux de distribution B2B dans l’exploitation de leurs données pour animer les ventes et la relation client.\nSon offre associe conseil, compétences marketing et technologiques, et suite logicielle propriétaire.\nPour développer de nouvelles relations commerciales, l’enjeu consiste à rapprocher cette expertise des problématiques de décideurs très sollicités. Une prise de contact doit leur donner une raison précise de consacrer du temps à un échange.",
    width: 640,
    imageGap: 24,
    image: { src: img("intro"), alt: "Illustration en noir et blanc : des personnages autour d’un ruban de données", w: 1325, h: 476 },
  },
  challenge: {
    lead: "identifier ces interlocuteurs et construire une proposition de discussion pertinente pour leur contexte.",
    leadWidth: 490,
  },
  sections: [
    {
      title: ["Un accompagnement", "direct du dirigeant"],
      gap: 125,
      parts: [
        {
          type: "text",
          gap: 63,
          width: 615,
          text: "Héroïstes a travaillé directement avec le dirigeant d’AIR DDM pour comprendre l’offre, ses points de différenciation et les expériences sur lesquelles appuyer la démarche commerciale.\nCette proximité permettait de relier les choix de prospection aux priorités de développement de l’entreprise.\nL’accompagnement associait réflexion stratégique et mise en œuvre : définir les segments à adresser, construire les messages et activer les contacts jusqu’au rendez-vous.",
        },
        {
          type: "grid",
          gap: 66,
          x: 766,
          width: 605,
          rowGap: 118,
          blocks: [
            {
              title: ["1. S’immerger pour comprendre", "l’offre et ses applications"],
              text: "Le travail a commencé par une immersion et des interviews pour approfondir la compréhension des services proposés.\nL’objectif était d’identifier ce qui pouvait susciter l’intérêt d’un futur client : les problématiques traitées, les contextes d’intervention et les expériences pertinentes pour chaque marché.\nCette étape a fourni la matière nécessaire pour construire une approche commerciale ancrée dans l’expertise réelle d’AIR DDM.\n\n**Comprendre précisément l’offre permet de proposer une conversation qui a du sens pour le prospect.**",
            },
            {
              title: ["2. Construire un message", "qui donne envie d’échanger"],
              text: "Héroïstes a travaillé le pitch commercial et les outils marketing associés pour rendre la proposition accessible et susciter l’intérêt.\nLeur rôle : permettre au décideur de reconnaître un sujet qui le concerne et de comprendre ce qu’un échange avec AIR DDM pourrait lui apporter.\nLes expériences de l’entreprise ont servi de points d’appui pour contextualiser les messages selon les segments adressés.\nCette préparation donnait une cohérence aux différents contacts : une même proposition, adaptée à l’interlocuteur et à son activité.",
            },
            {
              title: ["3. Cartographier une cinquantaine", "de comptes prioritaires"],
              text: "La démarche s’est appuyée sur une segmentation détaillée, construite autour de secteurs cohérents avec les expériences d’AIR DDM.\nEnviron cinquante comptes ont été cartographiés pour identifier les entreprises à adresser et les décideurs à approcher.\nCe mapping permettait de concentrer les efforts sur un périmètre précis et de préparer les prises de contact avec une meilleure compréhension des organisations ciblées.\n\n**Le ciblage constituait une étape stratégique à part entière : choisir où investir l’effort commercial et auprès de qui engager la discussion.**",
            },
            {
              title: ["4. Activer les contacts par", "email et LinkedIn"],
              text: "Une fois les cibles et les messages définis, Héroïstes a déployé des séquences de prospection par email et LinkedIn.\nLe marketing automation permettait d’organiser les prises de contact et les relances, tout en conservant une logique de segmentation.\nCes canaux offraient plusieurs occasions de faire émerger le sujet auprès des décideurs ciblés et de repérer des signaux concrets pour poursuivre l’approche.",
            },
          ],
        },
        {
          type: "grid",
          gap: 105,
          x: 766,
          width: 605,
          rowGap: 118,
          blocks: [
            {
              title: ["5. Passer à l’appel lorsque le", "contexte devient favorable"],
              text: "À partir des signaux identifiés, la démarche se prolongeait par des appels téléphoniques.\nCette intervention permettait de reprendre le sujet dans un échange direct et de progresser vers un rendez-vous.\nLa complémentarité des canaux structurait ainsi le parcours : présenter une proposition, observer les signaux, puis engager une conversation.\n\n**L’automatisation organisait l’approche ; le contact humain permettait de la faire avancer.**",
            },
          ],
        },
      ],
    },
    {
      title: ["Les résultats : des", "rendez-vous avec de", "grands comptes"],
      gap: 174,
      parts: [
        {
          type: "text",
          gap: 65,
          width: 660,
          text: "**Le dispositif a permis à AIR DDM d’obtenir des rendez-vous auprès de grands comptes ciblés.\nCe résultat concrétise l’ensemble du travail préparatoire : compréhension de l’offre, choix des segments, identification des décideurs et construction des messages.\nLa mission a ainsi ouvert des espaces de discussion commerciale avec des interlocuteurs difficiles à atteindre.**",
        },
      ],
    },
  ],
  cta: {
    title: [
      [{ text: "Vous souhaitez ouvrir de " }, { text: "nouvelles", accent: true }],
      [{ text: "discussions commerciales", accent: true }, { text: " ?" }],
    ],
    subtitle: [
      "Héroïstes accompagne les dirigeants et leurs équipes pour structurer leur",
      "approche et rencontrer les interlocuteurs pertinents.",
    ],
    button: { label: "Parlons de vos objectifs de développement commercial", href: "#contact" },
    background: "/images/cases/case-cta-bg.webp",
  },
};
