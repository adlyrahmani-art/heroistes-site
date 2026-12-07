/**
 * Pages Expertises (Figma « Heroistes Website — Final Pages »), dans l'ordre des onglets.
 * Textes : « \n » = retour à la ligne, ** ** = passage en turquoise.
 */
export type Expertise = {
  /** Adresse de la page, et nom des images : /images/expertises/{slug}.webp et {slug}-detail.webp */
  slug: string;
  name: string;
  /** Titre sur deux lignes, plus petit. */
  longTitle?: boolean;
  subtitle?: string;
  /** Corps du nom dans le visuel principal (px de la maquette). */
  nameSize: number;
  /**
   * Photo reprise de la maquette, dégradé sombre déjà incrusté (l'original manque).
   * À retirer quand l'original est fourni.
   */
  shaded?: boolean;
  intro: string;
  text: string;
  /** Bande défilante. */
  band: string;
  blocks: string[];
  /** Cas clients liés (slugs de content/cases/listing.ts). */
  cases: string[];
  seo: { title: string; description: string };
};

export const expertisePages: Expertise[] = [
  {
    slug: "conseil",
    name: "Conseil",
    subtitle: "Un conseil sur mesure.",
    nameSize: 120,
    intro:
      "Chez Héroïstes, le conseil est **transverse**.\nIl fait partie intégrante de chaque brique de production, de chaque expertise, tout au long de chaque projet.\nIl en est le **fil conducteur**, du premier atelier jusqu’au dernier résultat.",
    text: "Une stratégie prend tout son sens quand elle se lit dans une page de site, dans une campagne, dans le discours d’un commercial face à un acheteur.\nAvec vous, nous déclinons les bons axes et la bonne méthode de travail, au plus près du quotidien de vos équipes.",
    band: "Un conseil sur mesure",
    blocks: [
      "Le conseil, c’est la vision stratégique : un écosystème cohérent, homogène et efficient.\nVotre marque, votre site, vos campagnes et vos outils commerciaux parlent le même langage et servent le même objectif. Chaque décision s’appuie sur la précédente, et chaque investissement trouve sa place dans cet ensemble.",
      "Sur mesure, parce que chaque entreprise a son marché, son organisation et ses ambitions.\nNous partons de votre réalité, puis nous construisons avec vous une feuille de route classée par impact.\nNous préparons les options, vous arbitrez, puis nous prenons en charge l’opérationnel et ajustons jusqu’au résultat.",
      "Là où la machine et l’IA ne peuvent pas (encore) s’immiscer, le conseil, l’expertise et l’expérience restent des assets forts : les paroles, les arbitrages et les choix, d’humain à humain.",
    ],
    cases: ["peektoria", "orrizzon"],
    seo: {
      title: "Conseil en stratégie marketing B2B | Héroïstes",
      description:
        "Un conseil sur mesure, du premier atelier au dernier résultat : vision stratégique, feuille de route classée par impact et accompagnement de vos équipes.",
    },
  },
  {
    slug: "developpement-commercial",
    name: "Développement commercial",
    longTitle: true,
    nameSize: 88,
    shaded: true,
    intro:
      "Nous structurons votre approche commerciale en accompagnant la définition des cibles, des offres prioritaires, votre proposition de valeur : chaque choix se rattache à un objectif et vos équipes portent **un même discours** dans la durée et à tous les étages.",
    text: "Nous décloisonnons le marketing et le commerce.\nChez Héroïstes, ils avancent ensemble, avec des objectifs et des indicateurs communs.\nLe marketing se met au service du pipe commercial.",
    band: "Développement commercial",
    blocks: [
      "Nous connaissons les deux côtés de la table. L’un de nous a dirigé des achats, l’autre a développé des business pendant quinze ans.\nNous savons comment un acheteur compare ses fournisseurs, et à quel moment un commercial décroche son rendez-vous. Votre développement commercial se construit à partir de ces deux regards.",
      "Notre approche est sur mesure : votre marché, votre cycle de vente, votre équipe et vos outils.\nChaque dispositif retranscrit votre réalité et s’adapte à vos enjeux business, qu’il s’agisse de trouver de nouveaux prospects, de raccourcir un cycle de vente ou de soulager une équipe.",
      "Côté acquisition, nous activons le marketing direct, l’automation et tout l’écosystème des outils dédiés au marketing et au commerce. Prospection sur LinkedIn et par e-mail, messages écrits pour chaque décideur, réponses qualifiées avant d’entrer dans votre CRM : vos commerciaux reçoivent des opportunités avec des décideurs intéressés, et nous suivons chaque contact jusqu’au contrat signé.",
    ],
    cases: ["bioport", "air-ddm"],
    seo: {
      title: "Développement commercial B2B | Héroïstes",
      description:
        "Cibles, offres, proposition de valeur et prospection : Héroïstes structure votre approche commerciale et met le marketing au service de votre pipe.",
    },
  },
  {
    slug: "branding",
    name: "Branding et contenu",
    subtitle: "Agence de branding B2B.",
    nameSize: 117,
    intro:
      "Le branding définit un **territoire de marque** : l’ADN de l’entreprise et la valeur ajoutée de ses produits et de ses services, pensés pour répondre à son marché et à ses attentes. Ce territoire devient la référence commune qui guide chaque mot, chaque visuel et chaque prise de parole, et donne à votre organisation un **discours partagé**.",
    text: "Le branding au global, se matérialise par des images et des mots.\nPar eux, chacun perçoit l’identité de la marque et l’image qu’elle renvoie.\nLogo, charte, système graphique, ton, promesse : tout concourt à une marque reconnaissable au premier coup d’œil, sur votre site comme sur un salon ou porté par vos équipes au sein de vos points de vente et de distribution.\nÀ chaque point de contact client, tout doit être cohérent.",
    band: "Branding et contenu",
    blocks: [
      "Chez Héroïstes, nous imposons les marques sur leur marché. Remarquables et remarquées. Une marque B2B s’installe dans l’esprit des décideurs bien avant le premier rendez-vous, et nous faisons en sorte qu’elle y prenne toute sa place.",
      "Nos messages restent cohérents, exigeants et continus. Sans fausse note. Un même ton partout et dans la durée, pour que chaque prise de parole renforce la précédente.",
      "De là naît le manifeste. Le contenu, c’est la prise de parole de la marque, déclinée en supports concrets pour informer, divertir et engager vos cibles. Articles, livres blancs, études de cas, vidéos, posts LinkedIn : chaque sujet part d’une vraie question de vos acheteurs.",
      "Il fait briller la marque au quotidien, avec une stratégie éditoriale cohérente et alignée sur le branding.\nLe branding donne la voix, le contenu la fait entendre.",
    ],
    cases: ["orrizzon"],
    seo: {
      title: "Agence de branding B2B et contenu | Héroïstes",
      description:
        "Territoire de marque, identité et stratégie éditoriale : Héroïstes construit des marques B2B reconnaissables et un discours partagé par toute l’entreprise.",
    },
  },
  {
    slug: "digital",
    name: "Digital experience",
    subtitle: "Création de site web.",
    nameSize: 120,
    intro:
      "Les innovations technologiques bousculent la création de contenu. Notre parti pris : **la technologie au service de l’usage**. Un site prend toute sa valeur quand il sert ceux qui le visitent et l’activité de ceux qui le possèdent.",
    text: "Avec l’IA, les contraintes techniques reculent.\nHéroïstes utilise l’ensemble des socles techniques pour produire des sites au service d’un usage fluide, avec une expérience client irréprochable.\nNous choisissons la technologie en fonction du projet : site institutionnel, e-commerce B2B, landing page ou application métier.",
    band: "Digital experience",
    blocks: [
      "Nous construisons des services digitaux sécurisés, limpides et rapides, qui répondent à de vraies problématiques marchés. Sécurité, vitesse et référencement entrent dans le projet dès la conception, pour un site visible sur Google, cité par les IA et mesuré dès le premier jour.",
      "Nous travaillons des points de contact efficaces, pour faire évoluer chaque client et son business vers son optimum. Avant d’appeler, votre prospect passe sur votre site. Il veut comprendre votre offre, vérifier vos preuves et savoir à qui parler. Chaque page répond à ces attentes, puis mène à la prise de contact.",
      "Héroïstes accompagne la digitalisation de chaque client. L’accompagnement humain reste primordial, tout autant que les dispositifs digitaux sont au service du parcours client. Du cadrage aux maquettes, de la mise en ligne aux évolutions, nous restons à vos côtés à chaque étape.",
    ],
    cases: ["arkolia", "orrizzon", "carpigiani"],
    seo: {
      title: "Création de site web B2B et digital experience | Héroïstes",
      description:
        "Site institutionnel, e-commerce B2B, landing page ou application métier : des services digitaux sécurisés, rapides et pensés pour l’usage, par Héroïstes.",
    },
  },
  {
    slug: "acquisition",
    name: "Acquisition et performance",
    longTitle: true,
    subtitle: "Agence growth marketing B2B.",
    nameSize: 89,
    shaded: true,
    intro:
      "L’acquisition, c’est activer les bons leviers pour attirer de nouvelles audiences et des **prospects qualifiés** vers un écosystème digital pensé pour la conversion.\nHéroïstes maîtrise tous les leviers nécessaires :\nSEA, SEO, Meta, TikTok, e-mailing, et **le GEO, nouvel eldorado**.\nÊtre la réponse citée quand un décideur interroge une IA sur votre métier devient un levier à part entière.",
    text: "Pour vos prospects, l’acquisition ouvre l’entonnoir.\nPour Héroïstes, elle le ferme : c’est ici que nous évaluons la performance de tout ce qui a été construit avant, de la stratégie à la marque, du site aux campagnes.",
    band: "Devenez le héros de votre R.O.I",
    blocks: [
      "Tous les funnels sont optimisés. Nos dispositifs rendent vos investissements média performants, suivis et pilotés.\nNous visons la maîtrise des coûts et la rentabilité, dans une logique d’amélioration continue, avec tous les outils : GA4, Google Tag Manager, Google Search Console et un tracking personnalisé.\nDu clic au formulaire, chaque contact est rattaché à sa source.",
      "Nous suivons le CTR, le CPC, le trafic organique face au payant dans le temps, le taux d’engagement, le CPL et le CPA.\nIls donnent le taux de conversion, puis le R.O.I. en bout de chaîne, sans oublier la LTV.",
      "Nous testons, nous mesurons, puis nous accélérons. Les annonces et les pages sont testées sur des cycles courts, avec les mêmes indicateurs. Le budget est dirigé vers ce qui rapporte, de nouveaux tests repartent, et chaque euro investi trouve sa rentabilité.",
    ],
    cases: ["carpigiani", "arkolia", "praneo"],
    seo: {
      title: "Agence growth marketing B2B : acquisition et performance | Héroïstes",
      description:
        "SEA, SEO, GEO, Meta, TikTok et e-mailing : Héroïstes attire des prospects qualifiés et pilote la rentabilité de vos investissements, du clic au contrat.",
    },
  },
];

export const expertiseHref = (slug: string) => `/${slug}`;

export function getExpertise(slug: string): Expertise {
  const e = expertisePages.find((x) => x.slug === slug);
  if (!e) throw new Error(`Expertise inconnue : ${slug}`);
  return e;
}
