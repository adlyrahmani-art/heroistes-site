"use client";

import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CaseTags from "@/components/case/CaseTags";
import { caseHref, expertises, projects, type ExpertiseKey, type Project } from "@/content/cases/listing";
import Dust from "./Dust";
import styles from "./Listing.module.css";

type Filter = ExpertiseKey | null;

const two = (n: number) => String(n).padStart(2, "0");
const matches = (p: Project, filter: Filter) => !filter || p.tags.some((t) => t.key === filter);

/**
 * Projets en quinconce, filtrables par expertise. Les cartes écartées restent dans la page (masquées) : elles
 * gardent leur état d'entrée, et tous les liens sont présents sans JavaScript.
 */
export default function CaseListing() {
  const [filter, setFilter] = useState<Filter>(null);

  const choose = (next: Filter) => {
    if (next === filter) return;
    // Fondu entre les deux listes quand le navigateur le permet
    if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches)
      document.startViewTransition(() => flushSync(() => setFilter(next)));
    else setFilter(next);
  };

  // La hauteur de la page a changé : les entrées du footer se recalent
  useEffect(() => ScrollTrigger.refresh(), [filter]);

  const shown = projects.filter((p) => matches(p, filter));
  const options: { key: Filter; label: string }[] = [{ key: null, label: "Tous les projets" }, ...expertises];

  return (
    <section id="projets" className={styles.list} data-case-dark data-reveal aria-label="Projets">
      <Dust />
      <div className={styles.bar}>
        <p id="filter-label" className={styles.filterLabel}>
          Filtrer par expertise
        </p>
        <div className={styles.filters} role="group" aria-labelledby="filter-label">
          {options.map((o) => (
            <button key={o.label} type="button" aria-pressed={o.key === filter} onClick={() => choose(o.key)}>
              {o.label}
              {!o.key && <i aria-hidden="true">{projects.length}</i>}
            </button>
          ))}
        </div>
        <p className={styles.count} aria-live="polite">
          {shown.length > 1 ? `${shown.length} projets · du plus récent au plus ancien` : `${shown.length} projet`}
        </p>
      </div>

      <div className={`${styles.cards} ${shown.length && shown.length % 2 === 0 ? styles.roomy : ""}`}>
        <span className={styles.axis} aria-hidden="true" />
        {projects.map((p, i) => {
          const rank = shown.indexOf(p);
          return (
            <article key={p.slug} className={`${styles.card} ${rank % 2 === 1 ? styles.even : ""}`} hidden={rank < 0} data-in>
              <div className={styles.photo}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/images/cases/card-${p.slug}.jpg`} alt="" width={780} height={500} loading={i < 2 ? "eager" : "lazy"} />
                <p className={styles.sector}>{p.sector}</p>
              </div>
              <p className={styles.rank} aria-hidden="true">
                <b>{two(i + 1)}.</b> / {two(projects.length)}
              </p>
              <h2 className={styles.name}>{p.name}</h2>
              <p className={styles.subtitle}>{p.subtitle}</p>
              <p className={styles.figure}>
                <span className={styles.value}>
                  {p.figure.value}
                  {p.figure.suffix && (
                    <>
                      <span className="visually-hidden">{p.figure.suffix}</span>
                      <span className={p.figure.suffix === "+" ? styles.plus : styles.degree} aria-hidden="true" />
                    </>
                  )}
                </span>{" "}
                <span className={styles.figureText}>{p.figure.text}</span>
              </p>
              <CaseTags tags={p.tags} className={styles.tags} />
              {p.soon ? (
                <p className={styles.link}>
                  Bientôt disponible <strong>le cas {p.name}</strong>
                </p>
              ) : (
                <a href={caseHref(p.slug)} className={styles.link}>
                  Découvrez <strong>le cas {p.name}</strong>
                </a>
              )}
            </article>
          );
        })}
        {!shown.length && (
          <div className={styles.empty}>
            <p>Aucun projet présenté dans cette expertise pour le moment.</p>
            <button type="button" className="btn btn-light" onClick={() => choose(null)}>
              Voir tous les projets
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
