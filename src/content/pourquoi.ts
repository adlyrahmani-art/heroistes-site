// Section « Pourquoi une agence 100 % B2B » (maquette « Section Pourquoi choisir Md2 »).
// Contenu statique en attendant son passage dans Sanity. Gras : passages entre ** **.

type Photo = { src: string; alt: string; w: number; h: number };

export const pourquoi = {
  eyebrow: "Pourquoi une agence 100 % B2B",
  title: ["Des deux côtés", "de la table"],
  founders: [
    { src: "/images/pourquoi-saadi.jpg", alt: "Saadi, cofondateur d’Héroïstes", w: 319, h: 303 },
    { src: "/images/pourquoi-damien.jpg", alt: "Damien, cofondateur d’Héroïstes", w: 319, h: 303 },
  ] as Photo[],
  intro:
    "L’un de nous a dirigé les achats d’un groupe de l’énergie. L’autre a passé quinze ans à vendre des offres digitales.\nEnsemble, nous savons comment un acheteur B2B choisit son fournisseur, et à quel moment il tranche : bien avant le premier rendez-vous.",
  items: [
    {
      title: ["Il décide avant de", "vous rencontrer"],
      text: "**Il compare, recoupe, interroge** ses pairs.\nVotre site, vos contenus et vos preuves parlent pour vous bien avant vos commerciaux.",
      photo: { src: "/images/pourquoi-decide.jpg", alt: "Un acheteur feuillette un dossier", w: 319, h: 450 },
    },
    {
      title: ["Il doit convaincre", "en interne"],
      text: "**Direction, technique, finance** : chacun juge votre offre sur ses propres critères.\nNous écrivons votre offre pour qu’il puisse la résumer en deux phrases.",
      photo: { src: "/images/pourquoi-convaincre.jpg", alt: "Des décideurs étudient un document ensemble", w: 319, h: 400 },
    },
    {
      title: ["Il engage", "son nom"],
      text: "Un choix le suit longtemps.\nNous construisons les preuves qu’il posera sur la table le jour où on lui demandera « Pourquoi eux ? ».",
      photo: { src: "/images/pourquoi-engage.jpg", alt: "Signature d’un contrat", w: 319, h: 450 },
    },
  ] as { title: string[]; text: string; photo: Photo }[],
  outro: "En B2B, le héros, c’est le fournisseur qu’on appelle en premier.",
  cta: { label: "Lire notre manifeste", href: "/agence/" },
};
