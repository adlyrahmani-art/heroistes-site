import type { StructureResolver } from "sanity/structure";
import { EXPERTISE_IDS, expertiseId, SINGLETON_IDS } from "./documentRules";

const page = (S: Parameters<StructureResolver>[0], type: keyof typeof SINGLETON_IDS, title: string) =>
  S.listItem()
    .title(title)
    .id(type)
    .child(S.document().schemaType(type).documentId(SINGLETON_IDS[type]).title(title));

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Contenu")
    .items([
      S.listItem()
        .title("Pages")
        .id("pages")
        .child(
          S.list()
            .title("Pages")
            .items([
              page(S, "siteSettings", "Réglages"),
              page(S, "homePage", "Accueil"),
              page(S, "casesPage", "Cas clients (liste)"),
              page(S, "agencePage", "L’agence"),
              page(S, "contactForm", "Formulaire de contact"),
            ]),
        ),
      S.listItem()
        .title("Expertises")
        .id("expertises")
        .child(
          S.list()
            .title("Expertises")
            .items(
              EXPERTISE_IDS.map(([slug, title]) =>
                S.listItem().title(title).id(slug).child(S.document().schemaType("expertisePage").documentId(expertiseId(slug)).title(title)),
              ),
            ),
        ),
      S.documentTypeListItem("caseStudy").title("Cas clients"),
      S.documentTypeListItem("contactRequest").title("Demandes de contact"),
    ]);
