import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import CaseEffects from "@/components/case/CaseEffects";
import CaseListing from "@/components/listing/CaseListing";
import ListingHero from "@/components/listing/ListingHero";
import { cachedFetch, getDynamicFetchOptions } from "@/sanity/lib/live";
import { CONTACT_LEAD_QUERY } from "@/sanity/lib/queries";
import type { CONTACT_LEAD_QUERY_RESULT } from "../../../../sanity.types";

const title = "Cas clients B2B : nos projets et leurs résultats | Héroïstes";
const description =
  "Acquisition, développement commercial, marque et digital : découvrez les projets B2B menés par Héroïstes, l’enjeu de chaque client et les résultats obtenus.";
const images = [{ url: "/images/cases/listing-hero.jpg", width: 1920, height: 900, alt: "Cas clients Héroïstes" }];

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: "Héroïstes", locale: "fr_FR", type: "website", images },
  twitter: { card: "summary_large_image", title, description, images },
};

/** Page « Cas clients » (maquette « Page Cas clients — Listing ») : en-tête, filtre par expertise, projets en quinconce. */
export default async function CasesPage() {
  const options = await getDynamicFetchOptions();
  const { data } = await cachedFetch({ query: CONTACT_LEAD_QUERY, ...options });
  const lead = (data as CONTACT_LEAD_QUERY_RESULT)?.contactLead?.lead ?? [];
  return (
    <>
      <SiteHeader anchorBase="/" current="casClients" />
      <main>
        <CaseEffects />
        <ListingHero />
        <CaseListing />
      </main>
      <SiteFooter lead={lead} staticTone="light" flat />
    </>
  );
}
