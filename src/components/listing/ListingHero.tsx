import type { CSSProperties } from "react";
import RichText from "@/components/RichText";
import styles from "./Listing.module.css";

const delay = (i: number) => ({ "--i": i }) as CSSProperties;

/** En-tête de la page « Cas clients » : titre à gauche du trait central, promesse à droite. */
export default function ListingHero({ title, lead }: { title: string[]; lead?: string | null }) {
  return (
    <section className={styles.hero} data-case-hero aria-labelledby="listing-title">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.heroBg} src="/images/cases/listing-hero.webp" alt="" width={2560} height={1200} fetchPriority="high" />
      <span className={styles.axis} aria-hidden="true" />
      <div className={styles.heroHead}>
        <h1 id="listing-title" className={styles.h1}>
          {title.map((l, i) => (
            <span key={i} className={styles.ln}>
              <span style={delay(i + 1)}>{i ? " " : ""}{l}</span>
            </span>
          ))}
        </h1>
      </div>
      {lead && (
        <p className={`${styles.lead} ${styles.fade}`} style={delay(3)}>
          <RichText text={lead} />
        </p>
      )}
      <a href="#projets" className={`${styles.hint} ${styles.fade}`} style={delay(7)}>
        <svg viewBox="0 0 18 44" aria-hidden="true">
          <rect x="1" y="1" width="16" height="27" rx="8" />
          <path className={styles.wheel} d="M9 7v6" />
          <path d="M9 33v9M5 38l4 4 4-4" />
        </svg>
        <span>
          Scrollez pour <strong>voir nos travaux</strong>
        </span>
      </a>
    </section>
  );
}
