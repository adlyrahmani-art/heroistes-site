import RichText from "@/components/RichText";
import { clean, editAttr } from "@/sanity/lib/clean";
import { imageUrl } from "@/sanity/lib/image";
import WaveWord from "./WaveWord";
import type { EngagementData, HomeDoc } from "./homeTypes";
import styles from "./EngagementPanel.module.css";

/** Photos de la banque d'images Figma (C-02 et D-02, en portrait, ont un décor prolongé sur les côtés pour montrer la photo entière), à la place de celles du Studio (à y reporter une fois le site validé). */
const photos: Record<string, { src: string; alt: string }> = {
  "engagement-1": { src: "/images/engagements/mission-entiere.webp", alt: "Deux associés en manteau, de dos, avancent côte à côte dans la ville" },
  "engagement-2": { src: "/images/engagements/moyens.webp", alt: "Une main tient un chronomètre, un coureur s’élance sur la piste" },
  "engagement-3": { src: "/images/engagements/conseil.webp", alt: "Joueur d’échecs concentré sur son coup, dans un parc animé" },
  "engagement-4": { src: "/images/engagements/valeurs.webp", alt: "Un commerçant lève le rideau de sa boutique, au petit matin" },
  "engagement-5": { src: "/images/engagements/experience.webp", alt: "Mains d’un boxeur entourées de bandages usés" },
  "engagement-6": { src: "/images/engagements/resultat.webp", alt: "Un coureur franchit la ligne d’arrivée, bras ouverts" },
};

/** Lame d'un engagement (maquettes Section2-1*) : titre d'un côté de la ligne centrale, texte et photo de l'autre. */
export default function EngagementPanel({ item, index, doc }: { item: EngagementData; index: number; doc: HomeDoc }) {
  const key = clean(item._key);
  const path = (field: string) => `engagements[_key=="${key}"].${field}`;
  const num = `${String(index + 1).padStart(2, "0")}.`;
  const id = `eng-${index + 1}`;
  // Ratio de la photo : 536 / 321 (×2 pour la netteté), le point focal s'applique.
  const local = photos[key];
  const photo = local?.src ?? imageUrl(item.image, 1072, 642);

  return (
    <article
      className={`${styles.panel} ${clean(item.side) === "left" ? styles.titleLeft : styles.titleRight}`}
      data-panel
      data-reveal
      data-tone="light"
      aria-labelledby={id}
    >
      <span className={styles.axis} aria-hidden="true" />
      <WaveWord
        text={clean(item.ghost ?? "")}
        className={styles.ghost}
        speed="0.18"
        dataSanity={editAttr(doc, path("ghost"))}
      />

      <div className={styles.head}>
        <p className={styles.num}>{num}</p>
        <h3 id={id} className={styles.title}>
          {item.title?.map((l, i) => (
            <span key={i} className={styles.ln}>
              <span>{l}</span>
            </span>
          ))}
        </h3>
      </div>

      <div className={styles.body}>
        <p className={styles.text}>
          <RichText text={item.text ?? ""} />
        </p>
        <figure className={styles.photo} data-sanity={local ? undefined : editAttr(doc, path("image"))}>
          {photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt={local?.alt ?? clean(item.image?.alt ?? "")} loading="lazy" />
          )}
        </figure>
      </div>

      <a href="#expertises" className={`btn btn-ghost ${styles.cta}`}>Découvrez nos expertises</a>
      <a href="#cas-clients" className={styles.cases}>
        <small>Voir nos</small>
        Cas clients
      </a>
    </article>
  );
}
