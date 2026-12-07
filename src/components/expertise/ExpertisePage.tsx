import type { CSSProperties } from "react";
import type { Metadata } from "next";
import RichText from "@/components/RichText";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import CaseEffects from "@/components/case/CaseEffects";
import { caseHref, getProject } from "@/content/cases/listing";
import { expertiseHref, expertisePages, getExpertise } from "@/content/expertises";
import { fr } from "@/lib/typography";
import ExpertiseTabs from "./ExpertiseTabs";
import styles from "./Expertise.module.css";

export function expertiseMetadata(slug: string): Metadata {
  const { name, seo } = getExpertise(slug);
  const images = [{ url: `/images/expertises/${slug}.jpg`, alt: name }];
  return {
    ...seo,
    openGraph: { ...seo, siteName: "Héroïstes", locale: "fr_FR", type: "website", images },
    twitter: { card: "summary_large_image", ...seo, images },
  };
}

/** Page d'une expertise (Figma « Final Pages »), même gabarit pour les cinq. */
export default function ExpertisePage({ slug }: { slug: string }) {
  const e = getExpertise(slug);
  const i = expertisePages.indexOf(e);
  const names = [...expertisePages.slice(i), ...expertisePages.slice(0, i)]; // l'expertise de la page en premier
  const cases = e.cases.flatMap((s) => getProject(s) ?? []);

  return (
    <>
      <SiteHeader anchorBase="/" current="expertises" />
      <main className={styles.page} data-case-dark data-reveal>
        <CaseEffects />
        <ExpertiseTabs current={slug} />

        <header className={`${styles.head} ${e.longTitle ? styles.long : ""}`}>
          <h1 className={styles.h1}>{e.name}</h1>
          {e.subtitle && <p className={styles.sub}>{e.subtitle}</p>}
        </header>

        <div className={`${styles.visual} ${e.shaded ? styles.shaded : ""} ${e.longTitle ? styles.lower : ""}`} style={{ "--name": e.nameSize } as CSSProperties}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/expertises/${slug}.webp`} alt="" width={1664} height={860} fetchPriority="high" />
          {/* Noms défilants, raccourcis à la souris ; les onglets portent déjà ces liens au clavier et aux lecteurs d'écran */}
          <div className={styles.names} aria-hidden="true">
            <span className={styles.sizer}>{e.name}</span>
            <div className={styles.track}>
              {[0, 1, 2].map((k) => (
                <div key={k}>
                  {names.map((x) =>
                    x === e ? (
                      <span key={x.slug}>{x.name}</span>
                    ) : (
                      <a key={x.slug} href={expertiseHref(x.slug)} tabIndex={-1}>
                        {x.name}
                      </a>
                    ),
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className={styles.intro} data-in>
          <RichText text={fr(e.intro)} />
        </p>

        <div className={styles.duo}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/expertises/${slug}-detail.webp`} alt="" width={620} height={780} loading="lazy" data-in />
          <p data-in>{fr(e.text)}</p>
        </div>

        <div className={styles.band} aria-hidden="true">
          <div>
            {[0, 1].map((k) => (
              <p key={k}>{`${e.band} — `.repeat(3)}</p>
            ))}
          </div>
        </div>

        <div className={styles.blocks}>
          {e.blocks.map((b) => (
            <p key={b} data-in>
              {fr(b)}
            </p>
          ))}
        </div>

        <section className={styles.cases} aria-labelledby="cas-lies">
          <h2 id="cas-lies">
            <small>Découvrez</small> Nos cas clients.
          </h2>
          <div className={styles.cards}>
            {cases.map((p) => (
              <article key={p.slug} data-in>
                <div className={styles.photo}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/images/cases/card-${p.slug}.webp`} alt="" width={780} height={500} loading="lazy" />
                  <p>{p.sector}</p>
                </div>
                <h3>{p.name}</h3>
                <p className={styles.cardText}>{p.subtitle}</p>
                <p className={styles.link}>
                  {p.soon ? "Bientôt disponible" : "Découvrez"}{" "}
                  {p.soon ? <strong>le cas {p.name}</strong> : <a href={caseHref(p.slug)}>le cas {p.name}</a>}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter lead={[]} staticTone="light" flat hideTitle />
    </>
  );
}
