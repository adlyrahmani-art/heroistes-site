import type { Metadata } from "next";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import CaseEffects from "@/components/case/CaseEffects";
import { linkedin, manifesto } from "@/content/agence";
import { fr } from "@/lib/typography";
import styles from "./agence.module.css";

const title = "L’agence : un acheteur et un commercial réunis | Héroïstes";
const description =
  "Des achats d’un groupe de l’énergie à quinze ans de vente digitale : l’histoire des deux fondateurs d’Héroïstes et leur façon de décloisonner marketing et commerce.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, siteName: "Héroïstes", locale: "fr_FR", type: "website" },
};

/** Page L'agence (Figma « Page - L'agence, Manifeste simple ») : le manifeste, puis les profils LinkedIn. */
export default function AgencePage() {
  return (
    <>
      <SiteHeader anchorBase="/" current="agence" />
      <main className={styles.page} data-case-dark data-reveal>
        <CaseEffects />
        <h1 className="visually-hidden">L’agence Héroïstes</h1>
        <div className={styles.text}>
          {manifesto.map((p) => (
            <p key={p} data-in>
              {fr(p)}
            </p>
          ))}
        </div>
        <div className={styles.follow}>
          <h2>Nous suivre sur LinkedIn</h2>
          <ul>
            {linkedin.map((l) => (
              <li key={l.name}>
                {l.href ? (
                  <a href={l.href} target="_blank" rel="noopener noreferrer">
                    <span>{l.name}</span> <i aria-hidden="true">↗</i>
                  </a>
                ) : (
                  l.name
                )}
              </li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter lead={[]} staticTone="light" flat hideTitle />
    </>
  );
}
