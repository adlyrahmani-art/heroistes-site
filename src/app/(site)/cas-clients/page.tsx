import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import CaseEffects from "@/components/case/CaseEffects";
import CaseListing from "@/components/listing/CaseListing";
import ListingHero from "@/components/listing/ListingHero";

const title = "Cas clients B2B : nos projets et leurs résultats | Héroïstes";
const description =
  "Acquisition, développement commercial, marque et digital : découvrez les projets B2B menés par Héroïstes, l’enjeu de chaque client et les résultats obtenus.";
const images = [{ url: "/images/cases/listing-hero.webp", width: 2560, height: 1200, alt: "Cas clients Héroïstes" }];

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: "Héroïstes", locale: "fr_FR", type: "website", images },
  twitter: { card: "summary_large_image", title, description, images },
};

/** Titre avant le footer, propre à cette page (Figma) : l’accueil garde le sien. */
const lead = ["Votre prochaine étape :", "un premier échange"];

/** Page « Cas clients » (Figma « Page Cas clients — V2 Listing ») : en-tête, filtre par expertise, projets en quinconce. */
export default function CasesPage() {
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
