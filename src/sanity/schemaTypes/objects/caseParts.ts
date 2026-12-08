import { defineArrayMember, defineField, defineType } from "sanity";
import { BOLD_HINT, img, str, txt } from "../documents/helpers";

/**
 * Contenu des pages cas clients : chapitres libres, résultats et appel à l'action final.
 * Les réglages au pixel près (écarts, largeurs, tailles d'images) restent dans le code, rangés par cas et par
 * élément (clé `_key`) : le Studio ne porte que les textes, les images et les liens.
 */

const LINES_HINT = "Une entrée = une ligne à l’écran (ordinateur).";
const TEXT_HINT = `${BOLD_HINT} Un retour à la ligne dans le champ = un retour à la ligne à l’écran.`;

/** Liste de lignes courtes (titre sur plusieurs lignes). */
export const lines = (name: string, title: string, description = LINES_HINT, optional = true) =>
  defineField({
    name,
    title,
    type: "array",
    of: [defineArrayMember({ type: "string" })],
    description,
    validation: (Rule) =>
      Rule.custom((v: string[] | undefined) => {
        if (!optional && !v?.length) return `${title} : au moins une ligne.`;
        const i = v?.findIndex((l) => /[\r\n]/.test(l)) ?? -1;
        return i < 0 ? true : `Ligne ${i + 1} : pas de retour à la ligne, ajoutez une nouvelle ligne.`;
      }),
  });

const joined = (v: unknown) => (Array.isArray(v) ? v.join(" ") : "");

const video = defineField({
  name: "video",
  title: "Vidéo (facultatif)",
  description: "Fichier MP4, lu au clic. L’image sert alors de vignette, et son texte alternatif décrit la vidéo.",
  type: "file",
  options: { accept: "video/mp4" },
});

const link = defineField({
  name: "link",
  title: "Lien souligné (facultatif)",
  type: "object",
  options: { collapsible: true, collapsed: true },
  fields: [
    str("label", "Texte du lien", 80, true),
    defineField({ name: "href", title: "Adresse", description: "Vide : le texte s’affiche sans lien.", type: "url" }),
  ],
});

const caseText = defineArrayMember({
  type: "object",
  name: "caseText",
  title: "Texte",
  fields: [txt("text", "Texte", TEXT_HINT)],
  preview: { select: { subtitle: "text" }, prepare: ({ subtitle }) => ({ title: "Texte", subtitle }) },
});

const caseBullets = defineArrayMember({
  type: "object",
  name: "caseBullets",
  title: "Liste à puces",
  fields: [
    defineField({
      name: "items",
      title: "Puces",
      description: BOLD_HINT,
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      validation: (Rule) => Rule.min(1).error("Au moins une puce."),
    }),
  ],
  preview: { select: { items: "items" }, prepare: ({ items }) => ({ title: "Liste à puces", subtitle: joined(items) }) },
});

const caseGrid = defineArrayMember({
  type: "object",
  name: "caseGrid",
  title: "Blocs sur deux colonnes",
  fields: [
    defineField({
      name: "blocks",
      title: "Blocs",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "caseGridBlock",
          title: "Bloc",
          fields: [lines("title", "Titre du bloc", LINES_HINT, false), txt("text", "Texte", TEXT_HINT)],
          preview: { select: { title: "title", subtitle: "text" }, prepare: ({ title, subtitle }) => ({ title: joined(title), subtitle }) },
        }),
      ],
      validation: (Rule) => Rule.min(1).error("Au moins un bloc."),
    }),
  ],
  preview: { select: { blocks: "blocks" }, prepare: ({ blocks }) => ({ title: "Blocs sur deux colonnes", subtitle: `${blocks?.length ?? 0} bloc(s)` }) },
});

const caseRow = defineArrayMember({
  type: "object",
  name: "caseRow",
  title: "Image et texte côte à côte",
  fields: [
    defineField({
      name: "side",
      title: "Côté de l’image",
      type: "string",
      options: { list: [{ title: "Gauche", value: "left" }, { title: "Droite", value: "right" }], layout: "radio" },
      initialValue: "right",
    }),
    img("image", "Image"),
    video,
    lines("title", "Titre (facultatif)"),
    txt("text", "Texte", TEXT_HINT),
    link,
  ],
  preview: {
    select: { title: "title", subtitle: "text", media: "image" },
    prepare: ({ title, subtitle, media }) => ({ title: joined(title) || "Image et texte", subtitle, media }),
  },
});

const caseWide = defineArrayMember({
  type: "object",
  name: "caseWide",
  title: "Grande image",
  fields: [img("image", "Image"), video, link],
  preview: { select: { media: "image", alt: "image.alt" }, prepare: ({ media, alt }) => ({ title: "Grande image", subtitle: alt, media }) },
});

const caseCycle = defineArrayMember({
  type: "object",
  name: "caseCycle",
  title: "Cycle (schéma circulaire)",
  fields: [
    lines("center", "Texte au centre", LINES_HINT, false),
    str("note", "Note sous le cycle", 200, true),
    defineField({
      name: "steps",
      title: "Étapes",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "caseCycleStep",
          title: "Étape",
          fields: [str("title", "Titre", 40), str("note", "Note", 120, true)],
          preview: { select: { title: "title", subtitle: "note" } },
        }),
      ],
      validation: (Rule) => Rule.min(2).error("Au moins deux étapes."),
    }),
  ],
  preview: { select: { center: "center" }, prepare: ({ center }) => ({ title: "Cycle", subtitle: joined(center) }) },
});

export const caseSection = defineType({
  type: "object",
  name: "caseSection",
  title: "Chapitre",
  fields: [
    lines("title", "Grand titre (facultatif)"),
    lines("subtitle", "Suite du titre, plus petite (facultatif)"),
    defineField({
      name: "parts",
      title: "Contenu",
      description: "Textes, listes, blocs, images… dans l’ordre de la page.",
      type: "array",
      of: [caseText, caseBullets, caseGrid, caseRow, caseWide, caseCycle],
    }),
  ],
  preview: {
    select: { title: "title", parts: "parts" },
    prepare: ({ title, parts }) => ({ title: joined(title) || "(chapitre sans grand titre)", subtitle: `${parts?.length ?? 0} élément(s)` }),
  },
});

export const caseResults = defineType({
  type: "object",
  name: "caseResults",
  title: "Résultats",
  fields: [
    lines("title", "Titre", LINES_HINT, false),
    str("subtitle", "Ligne sous le titre (facultatif)", 80, true),
    defineField({
      name: "stats",
      title: "Chiffres",
      description: "1 à 3. Un seul chiffre : chiffre et texte côte à côte.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "caseStat",
          title: "Chiffre",
          fields: [
            defineField({ name: "value", title: "Valeur (compteur animé)", description: "Facultatif. Nombre seul, sans signe.", type: "number" }),
            defineField({ name: "approx", title: "Précédé de « ≈ »", type: "boolean", initialValue: false }),
            defineField({
              name: "suffix",
              title: "Signe après la valeur",
              type: "string",
              options: { list: [{ title: "+", value: "+" }, { title: "%", value: "%" }], layout: "radio" },
            }),
            str("label", "Ou chiffre en toutes lettres (ex. « 1 lead »)", 20, true),
            str("labelLine2", "Seconde ligne plus petite (ex. « sur 2 »)", 20, true),
            txt("text", "Texte sous le chiffre", `${TEXT_HINT} Première ligne en gras avec **…**.`),
          ],
          preview: {
            select: { value: "value", label: "label", suffix: "suffix", text: "text" },
            prepare: ({ value, label, suffix, text }) => ({ title: `${value ?? label ?? ""}${suffix ?? ""}` || "(texte seul)", subtitle: text }),
          },
        }),
      ],
      validation: (Rule) => Rule.max(3).error("3 chiffres maximum."),
    }),
    txt("summary", "Texte en gras sous les chiffres (facultatif)", "Un retour à la ligne dans le champ = un retour à la ligne à l’écran.", true),
    txt("statement", "Phrase à la place des chiffres (facultatif)", "Affichée en turquoise quand il n’y a pas de chiffres.", true),
  ],
});

export const caseCta = defineType({
  type: "object",
  name: "caseCta",
  title: "Appel à l’action final",
  fields: [
    lines("title", "Titre", `${LINES_HINT} Mot en turquoise entre **…**.`, false),
    lines("subtitle", "Sous-titre en gras", `${LINES_HINT} Ligne vide : ligne sautée.`),
    txt("text", "Phrase avant le bouton (facultatif)", undefined, true),
    defineField({
      name: "button",
      title: "Bouton",
      type: "object",
      fields: [str("label", "Texte du bouton", 60), str("href", "Lien", undefined, true)],
      initialValue: { href: "#contact" },
    }),
  ],
});
