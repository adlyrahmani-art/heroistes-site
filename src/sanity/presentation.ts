import { defineLocations, type PresentationPluginOptions } from "sanity/presentation";

const home = { title: "Accueil", href: "/" };

export const resolve: PresentationPluginOptions["resolve"] = {
  locations: {
    homePage: defineLocations({ message: "Cette page est l'accueil du site.", locations: [home] }),
    siteSettings: defineLocations({ message: "Ces réglages sont utilisés sur tout le site.", locations: [home] }),
    contactForm: defineLocations({ message: "Ce formulaire est affiché sur l'accueil.", locations: [home] }),
    casesPage: defineLocations({ message: "Page « Cas clients ».", locations: [{ title: "Cas clients", href: "/cas-clients" }] }),
    agencePage: defineLocations({ message: "Page « L’agence ».", locations: [{ title: "L’agence", href: "/agence" }] }),
    expertisePage: defineLocations({
      select: { title: "name", id: "_id" },
      resolve: (doc) => ({
        locations: doc?.id ? [{ title: doc.title || "Expertise", href: `/${String(doc.id).replace(/^(drafts\.)?expertise-/, "")}` }] : [],
      }),
    }),
    caseStudy: defineLocations({
      select: { title: "title", slug: "slug.current" },
      resolve: (doc) => ({
        locations: [
          ...(doc?.slug ? [{ title: doc.title || "Sans titre", href: `/cas-clients/${doc.slug}` }] : []),
          { title: "Cas clients", href: "/cas-clients" },
          home,
        ],
      }),
    }),
  },
};
