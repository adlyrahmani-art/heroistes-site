import { defineArrayMember, defineField, defineType } from "sanity";
import { languageField } from "../fields";
import { str } from "./helpers";

/** Page L'agence : le manifeste, puis les profils LinkedIn. */
export const agencePage = defineType({
  name: "agencePage",
  title: "L’agence",
  type: "document",
  fields: [
    languageField,
    defineField({
      name: "manifesto",
      title: "Manifeste",
      description: "Un paragraphe par entrée. Un retour à la ligne dans le champ = un retour à la ligne à l’écran.",
      type: "array",
      of: [defineArrayMember({ type: "text", rows: 4 })],
      validation: (Rule) => Rule.min(1),
    }),
    defineField({
      name: "linkedin",
      title: "Nous suivre sur LinkedIn",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "linkedinProfile",
          title: "Profil",
          fields: [
            str("name", "Nom", 40),
            defineField({ name: "href", title: "Adresse du profil", description: "Vide : le nom s’affiche sans lien.", type: "url" }),
          ],
          preview: { select: { title: "name", subtitle: "href" } },
        }),
      ],
    }),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "L’agence" }) },
});
