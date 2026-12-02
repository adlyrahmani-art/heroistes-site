import type { CSSProperties } from "react";
import RichText from "@/components/RichText";
import type { StaticCase } from "@/content/cases";
import styles from "./Case.module.css";

type Challenge = Partial<Omit<StaticCase["challenge"], "lead" | "text">> & {
  title?: string | null;
  lead?: string | null;
  text?: string | null;
};

/** « Notre défi » : colonne de droite, alignée à droite. */
export default function CaseChallenge({ challenge }: { challenge: Challenge }) {
  const { title, lead, text, width, leadWidth, gap, textGap } = challenge;
  const vars = {
    ...(width && { "--def-w": width }),
    ...(leadWidth && { "--lead-w": leadWidth }),
    ...(gap && { "--def-gap": gap }),
    ...(textGap && { "--def-text-gap": textGap }),
  } as CSSProperties;
  return (
    <section className={`${styles.section} ${styles.challenge}`} style={vars} data-in>
      <h2 className={styles.display}>{title || "Notre défi"}</h2>
      {lead && <p className={styles.lead}>{lead}</p>}
      {text && (
        <p className={styles.text}>
          <RichText text={text} />
        </p>
      )}
    </section>
  );
}
