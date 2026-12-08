import { defineArrayMember, defineField, defineType } from "sanity";
import { languageField } from "../fields";
import { img, str, txt } from "./helpers";

const TURQUOISE_HINT = "Passage en turquoise avec **texte**. Un retour à la ligne dans le champ = un retour à la ligne à l’écran.";
const LINE_HINT = "Un retour à la ligne dans le champ = un retour à la ligne à l’écran.";

/** Page d'une expertise (5 pages fixes : leur adresse et leur ordre sont dans le code). */
export const expertisePage = defineType({
  name: "expertisePage",
  title: "Expertise",
  type: "document",
  fields: [
    languageField,
    str("name", "Nom", 40),
    str("subtitle", "Sous-titre (facultatif)", 60, true),
    defineField({ ...img("image", "Visuel principal"), description: "Format 1664 × 860, le nom de l’expertise défile par-dessus." }),
    txt("intro", "Introduction", TURQUOISE_HINT),
    defineField({ ...img("detailImage", "Photo à côté du texte"), description: "Format 620 × 780." }),
    txt("text", "Texte à côté de la photo", LINE_HINT),
    str("band", "Bande défilante", 60),
    defineField({
      name: "blocks",
      title: "Blocs de texte",
      description: LINE_HINT,
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 5 })],
      validation: (Rule) => Rule.min(1).max(4),
    }),
    defineField({
      name: "cases",
      title: "Cas clients liés",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "caseStudy" }] })],
      validation: (Rule) => Rule.unique(),
    }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
  ],
  preview: { select: { title: "name", media: "image" } },
});
