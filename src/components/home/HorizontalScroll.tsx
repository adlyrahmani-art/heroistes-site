"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./HorizontalScroll.module.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Piste horizontale épinglée (réf. m-n.fr) : la molette fait défiler les lames de gauche à droite.
 * Dans les lames :
 * - [data-panel]       une lame ; data-tone="light|dark" règle la couleur du header
 * - [data-reveal]      la lame reçoit la classe .is-in quand elle entre à l'écran
 * - [data-speed="0.2"] parallaxe horizontale (positif = plus lent que la piste)
 * `background` reste fixe derrière la piste pendant que les lames défilent.
 * `hold` : la piste reste épinglée un écran de plus, le temps que le footer la pousse vers la gauche.
 */
type Props = { children: ReactNode; id?: string; label?: string; background?: ReactNode; hold?: boolean };

export default function HorizontalScroll({ children, id, label, background, hold = false }: Props) {
  const wrapRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const track = trackRef.current!;
    const panels = gsap.utils.toArray<HTMLElement>("[data-panel]", track);
    const distance = () => track.scrollWidth - window.innerWidth;

    const setTone = (tone?: string) => {
      document.body.dataset.tone = tone ?? "dark";
    };
    // Lame sous le header (bord gauche de l'écran)
    const toneAt = (x: number) => {
      const p = panels.find((el) => el.offsetLeft <= x + 80 && el.offsetLeft + el.offsetWidth > x + 80);
      setTone(p?.dataset.tone);
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.matchMedia({
        // Mobile et tablette portrait : lames empilées verticalement (une piste horizontale épinglée
        // pilotée au doigt est peu lisible sur un écran vertical) ; elles apparaissent au défilement
        "(max-width: 1024px)": () => {
          panels.forEach((panel) => {
            ScrollTrigger.create({
              trigger: panel,
              start: "top 75%",
              once: true,
              onEnter: () => panel.classList.add("is-in"),
            });
            ScrollTrigger.create({
              trigger: panel,
              start: "top 60px",
              end: "bottom 60px",
              onToggle: (self) => self.isActive && setTone(panel.dataset.tone),
            });
          });
        },
        "(min-width: 1025px)": () => desktop(),
      });
    }, wrap);

    function desktop() {
      const held = hold && !matchMedia("(prefers-reduced-motion: reduce)").matches;
      const pin = ScrollTrigger.create({
        trigger: wrap,
        pin: true,
        start: "top top",
        end: () => "+=" + (distance() + (held ? window.innerHeight : 0)),
        invalidateOnRefresh: true,
      });
      // La section passe sous le header avant que la piste n'avance
      ScrollTrigger.create({ trigger: wrap, start: "top 60px", onEnter: () => toneAt(-gsap.getProperty(track, "x") as number) });
      const move = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          scrub: 1,
          // Mêmes bornes que l'épinglage, en valeurs absolues : mesurées sur la section, elles compteraient son espace réservé
          start: () => pin.start,
          end: () => pin.start + distance(),
          invalidateOnRefresh: true,
          onUpdate: () => toneAt(-gsap.getProperty(track, "x") as number),
          onLeave: () => toneAt(distance()),
          onEnterBack: () => toneAt(-gsap.getProperty(track, "x") as number),
        },
      });

      // Entrée des lames : titre d'abord, puis contenu (transitions CSS sur .is-in)
      panels.forEach((panel) => {
        if (!panel.matches("[data-reveal]")) return;
        const onEnter = () => panel.classList.add("is-in");
        // Première lame : elle arrive par le bas, avec la section
        if (panel === panels[0]) ScrollTrigger.create({ trigger: wrap, start: "top 60%", once: true, onEnter });
        else ScrollTrigger.create({ trigger: panel, containerAnimation: move, start: "left 70%", onEnter });
      });

      // Parallaxe : chaque calque glisse à sa propre vitesse pendant la traversée de sa lame
      gsap.utils.toArray<HTMLElement>("[data-speed]", track).forEach((el) => {
        const speed = parseFloat(el.dataset.speed || "0");
        const panel = el.closest<HTMLElement>("[data-panel]")!;
        gsap.fromTo(
          el,
          { x: () => speed * window.innerWidth },
          {
            x: () => -speed * window.innerWidth,
            ease: "none",
            scrollTrigger: {
              trigger: panel,
              containerAnimation: move,
              start: "left right",
              end: "right left",
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        );
      });
    }

    setTone("dark");
    return () => {
      ctx.revert();
      delete document.body.dataset.tone;
    };
  }, [hold]);

  return (
    <section ref={wrapRef} id={id} aria-label={label} className={styles.wrap} data-cursor="scroll">
      {background && (
        <div className={styles.bg} aria-hidden="true">
          {background}
        </div>
      )}
      {/* data-shift : le footer pousse la dernière piste vers la gauche sans toucher à son propre défilement */}
      <div className={styles.shift} data-shift>
        <div ref={trackRef} className={styles.track}>
          {children}
        </div>
      </div>
    </section>
  );
}
