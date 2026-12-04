"use client";

import { useRef, useState } from "react";
import styles from "./CaseVideo.module.css";

/**
 * Vidéo d'un cas : la vignette seule est chargée avec la page (en différé). Le fichier vidéo n'est téléchargé
 * qu'au clic (preload="none"), puis lu avec le son et les commandes du navigateur. La vignette revient à la fin.
 */
export default function CaseVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);

  const play = () => {
    setOn(true);
    video.current?.focus();
    video.current?.play().catch(() => {}); // refus du navigateur : les commandes restent affichées
  };
  const end = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setOn(false);
  };

  return (
    <div className={styles.video}>
      <video ref={video} src={src} preload="none" playsInline controls={on} tabIndex={on ? 0 : -1} aria-label={label} onEnded={end} />
      {!on && (
        <button type="button" onClick={play} aria-label={`Lire la vidéo : ${label}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={poster} alt="" loading="lazy" />
          <svg viewBox="0 0 84 84" aria-hidden="true">
            <circle cx="42" cy="42" r="42" />
            <path d="M34 28v28l24-14z" />
          </svg>
        </button>
      )}
    </div>
  );
}
