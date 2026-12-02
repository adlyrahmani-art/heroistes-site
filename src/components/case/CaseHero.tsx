import type { CSSProperties } from "react";
import RichText from "@/components/RichText";
import type { CaseTag, StaticCase } from "@/content/cases";
import CaseTags from "./CaseTags";
import styles from "./CaseHero.module.css";

type Img = { src: string; alt: string; edit?: string };

export type CaseHeroData = {
  name?: string | null;
  nameLine2?: string | null;
  subtitle: string[];
  intro?: string | null;
  highlights?: string[];
  background?: Img;
  logo?: Img & { w: number; h: number; disc?: boolean };
  /** Réglages d'un cas rédigé dans le code (px à 1920). */
  layout?: Pick<StaticCase["hero"], "headHeight" | "subtitleGap" | "introGap" | "introWidth" | "logoGap" | "top" | "bottom">;
};

/**
 * En-tête sombre : fond en niveaux de gris, trait central, colonne de droite (logo, nom, sous-titre, intro, points
 * forts ou pastilles d'expertises). Logo de forme libre affiché à sa taille réelle à 1920, ou dans un disque.
 * Le nom peut avoir une seconde ligne plus petite (« France »).
 */
export default function CaseHero({ hero, tags, tagsGap }: { hero: CaseHeroData; tags?: CaseTag[]; tagsGap?: number }) {
  const { logo, background: bg, layout, nameLine2 } = hero;
  const vars = {
    ...(layout?.headHeight && { "--head": layout.headHeight }),
    ...(layout?.subtitleGap && { "--sub-gap": layout.subtitleGap }),
    ...(layout?.introGap && { "--intro-gap": layout.introGap }),
    ...(layout?.introWidth && { "--intro-w": layout.introWidth }),
    ...(layout?.logoGap && { "--logo-gap": layout.logoGap }),
    ...(layout?.top && { "--top": layout.top }),
    ...(layout?.bottom && { "--bottom": layout.bottom }),
    ...(tagsGap && { "--tags-gap": tagsGap }),
  } as CSSProperties;

  return (
    <section className={`${styles.hero} ${tags?.length ? styles.tagged : ""}`} style={vars} data-case-hero aria-labelledby="case-title">
      {bg && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className={styles.bg} src={bg.src} alt={bg.alt} fetchPriority="high" data-sanity={bg.edit} />
      )}
      <span className={styles.axis} aria-hidden="true" />
      <div className={`${styles.col} ${logo && !logo.disc ? styles.free : ""}`}>
        <div className={styles.head}>
          {logo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              className={logo.disc ? styles.logo : styles.logoFree}
              src={logo.src}
              alt={logo.alt}
              width={logo.w}
              height={logo.h}
              style={logo.disc ? undefined : ({ "--lw": logo.w } as CSSProperties)}
              data-sanity={logo.edit}
            />
          )}
          <h1 id="case-title" className={`${styles.name} ${nameLine2 ? styles.twoLines : ""}`}>
            <span>{hero.name}</span>
            {nameLine2 && <span className={styles.nameLine2}> {nameLine2}</span>}
          </h1>
          {!!hero.subtitle.length && (
            <p className={styles.subtitle}>
              {hero.subtitle.map((l, i) => (
                <span key={i}>{i ? " " : ""}{l}</span>
              ))}
            </p>
          )}
        </div>
        {hero.intro && (
          <p className={styles.intro}>
            <RichText text={hero.intro} />
          </p>
        )}
        {tags?.length ? (
          <CaseTags tags={tags} className={styles.tags} />
        ) : (
          !!hero.highlights?.length && (
            <ul className={styles.highlights}>
              {hero.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          )
        )}
      </div>
    </section>
  );
}
