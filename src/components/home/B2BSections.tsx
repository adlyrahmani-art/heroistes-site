"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RichText from "@/components/RichText";
import LogoSmoke3D from "@/components/LogoSmoke3D";
import { pourquoi } from "@/content/pourquoi";
import styles from "./B2BSections.module.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Bloc 9.5 « Pourquoi » sur fond clair : le symbole 3D en particules floues
 * (qui se disperse puis se reconstruit) reste derrière (calque profond).
 * Transition en parallaxe (réf. calques d'Osmo) : la section claire glisse par-dessus
 * la piste Expertises, qui recule plus lentement.
 */
export default function B2BSections() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const ctx = gsap.context(() => {
      // Header en encre sur ce fond clair
      ScrollTrigger.create({
        trigger: root,
        start: "top 60px",
        end: "bottom 60px",
        // Image suivante : passe après la piste Expertises, qui remet « dark » en sortant.
        // En sortant par le bas, on laisse la section Cas clients régler la couleur (sinon les deux
        // déclencheurs, au même point de défilement, se disputaient et le header restait blanc).
        onEnter: () => requestAnimationFrame(() => (document.body.dataset.tone = "light")),
        onEnterBack: () => requestAnimationFrame(() => (document.body.dataset.tone = "light")),
        onLeaveBack: () => requestAnimationFrame(() => (document.body.dataset.tone = "dark")),
      });

      if (reduce) return;

      // Transitions en calques : ordinateur seulement (sur mobile, le décalage poussait le bas des
      // Expertises sous la section suivante et cassait l'espacement entre sections)
      ScrollTrigger.matchMedia({ "(min-width: 1025px)": () => layers() });
    }, root);

    function layers() {
      const root = ref.current!;
      // Expertises → Pourquoi : la lame sombre recule (et s'assombrit) sous la section claire.
      // On anime son contenu (fond fixe + piste), jamais le conteneur épinglé : un transform
      // sur celui-ci casserait l'épinglage quand on remonte.
      const prev = document.getElementById("expertises");
      if (prev) {
        gsap.fromTo(
          prev.children,
          { y: 0, opacity: 1 },
          {
            y: () => innerHeight * 0.3,
            opacity: 0.45,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top bottom",
              end: "top top",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      }
    }

    // Entrées : un bloc monte dès qu'il entre à l'écran. IntersectionObserver plutôt qu'un seuil
    // de défilement, que le bouton tout en bas de page n'atteignait jamais (il restait invisible).
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add(styles.in);
          io.unobserve(e.target);
        }),
      { threshold: 0.1 },
    );
    root.querySelectorAll("[data-in]").forEach((el) => io.observe(el));

    return () => {
      ctx.revert();
      io.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={styles.scene} data-smoke-scene>
      <div className={styles.bg} aria-hidden="true">
        <LogoSmoke3D className={styles.smoke} />
      </div>

      {/* Bloc 9.5 · Pourquoi une agence 100 % B2B (maquette « Section Pourquoi choisir Md2 », contenu statique) */}
      <section
        id="pourquoi"
        className={`${styles.section} ${styles.pourquoi}`}
        aria-labelledby="pourquoi-title"
      >
        <div>
          <header className={styles.why}>
            {pourquoi.founders.map((p, i) => (
              <figure key={p.src} className={`${styles.founder} ${i ? styles.founderR : ""}`} data-in>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" />
              </figure>
            ))}
            <div className={styles.whyHead} data-in>
              <p className={styles.eyebrow}>{pourquoi.eyebrow}</p>
              <h2 id="pourquoi-title" className={`${styles.title} ${styles.whyTitle}`}>
                {pourquoi.title.map((l) => (
                  <span key={l}>{l}</span>
                ))}
              </h2>
            </div>
            <p className={`${styles.intro} ${styles.whyIntro}`} data-in>
              {pourquoi.intro}
            </p>
          </header>

          <ul className={styles.reasons}>
            {pourquoi.items.map((it, i) => (
              <li key={it.photo.src} className={`${styles.reason} ${i === 1 ? styles.reasonMid : ""}`}>
                <figure className={styles.portrait} data-in>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.photo.src} alt={it.photo.alt} width={it.photo.w} height={it.photo.h} loading="lazy" />
                </figure>
                <div className={styles.reasonText} data-in>
                  <h3 className={styles.h3}>
                    {it.title.map((l) => (
                      <span key={l}>{l}</span>
                    ))}
                  </h3>
                  <p className={styles.text}>
                    <RichText text={it.text} />
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <p className={styles.whyOutro} data-in>
            {pourquoi.outro}
          </p>
          <a href={pourquoi.cta.href} className={`btn btn-ghost ${styles.cta} ${styles.whyCta}`} data-in>
            {pourquoi.cta.label}
          </a>
        </div>
      </section>
    </div>
  );
}
