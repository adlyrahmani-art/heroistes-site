import { defineArrayMember, defineField, defineType } from "sanity";
import { languageField } from "../fields";
import { lines } from "../objects/caseParts";
import { txt } from "./helpers";

/** Page « Cas clients » : en-tête et ordre des projets (qui fixe aussi « projet précédent / suivant »). */
export const casesPage = defineType({
  name: "casesPage",
  title: "Page Cas clients",
  type: "document",
  fields: [
    languageField,
    lines("title", "Titre", "Une entrée = une ligne à l’écran.", false),
    txt("lead", "Texte à droite du titre", "Mettre en gras avec **texte**. Un retour à la ligne dans le champ = un retour à la ligne à l’écran."),
    defineField({
      name: "cases",
      title: "Projets, du plus récent au plus ancien",
      description: "Glissez pour changer l’ordre. Cet ordre fixe aussi « projet précédent / suivant » en bas des cas.",
      type: "array",
      of: [defineArrayMember({ type: "reference", to: [{ type: "caseStudy" }] })],
      validation: (Rule) => Rule.unique(),
    }),
    lines("footerLead", "Titre avant le pied de page", "Une entrée = une ligne à l’écran."),
    defineField({ name: "seo", title: "SEO", type: "seo" }),
  ],
  preview: { prepare: () => ({ title: "Page Cas clients" }) },
});
