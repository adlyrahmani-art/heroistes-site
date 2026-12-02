import type { CaseTag } from "@/content/cases";
import styles from "./CaseTags.module.css";

/** Pastilles d'expertises d'un cas (en-tête de la page détail et cartes du listing). */
export default function CaseTags({ tags, className = "" }: { tags: CaseTag[]; className?: string }) {
  return (
    <ul className={`${styles.tags} ${className}`} aria-label="Expertises mobilisées">
      {tags.map((t) => (
        <li key={t.label}>{t.label}</li>
      ))}
    </ul>
  );
}
