"use client";

import { useEffect, useRef } from "react";
import { expertiseHref } from "@/content/expertises";
import styles from "./Expertise.module.css";

/** Onglets des 5 expertises : des liens entre pages. Sur petit écran la rangée défile, l'onglet actif est amené au centre. */
export default function ExpertiseTabs({ current, names }: { current: string; names: { slug: string; name: string }[] }) {
  const row = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const ul = row.current;
    const on = ul?.querySelector<HTMLElement>("[aria-current]");
    if (ul && on) ul.scrollLeft = on.offsetLeft - (ul.clientWidth - on.offsetWidth) / 2;
  }, []);

  return (
    <nav className={styles.tabs} aria-label="Nos expertises">
      <ul ref={row}>
        {names.map((e) => (
          <li key={e.slug}>
            <a href={expertiseHref(e.slug)} aria-current={e.slug === current ? "page" : undefined}>
              {e.name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
