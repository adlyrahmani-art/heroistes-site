import type { CasePart } from "@/content/cases";
import styles from "./CaseSections.module.css";

type Cycle = Extract<CasePart, { type: "cycle" }>;

const R = 170;
const at = (deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [+(R + R * Math.sin(a)).toFixed(1), +(R - R * Math.cos(a)).toFixed(1)];
};

/** Arc fléché entre deux étapes (angles depuis le haut, sens horaire). */
function arrow(from: number) {
  const [x0, y0] = at(from + 22);
  const [x1, y1] = at(from + 69);
  // Pointe : deux traits à ±35° de la tangente d'arrivée
  const t = ((from + 69) * Math.PI) / 180;
  const head = [-35, 35].map((d) => {
    const a = t + Math.PI + (d * Math.PI) / 180;
    return `M${x1} ${y1}L${(x1 + 12 * Math.cos(a)).toFixed(1)} ${(y1 + 12 * Math.sin(a)).toFixed(1)}`;
  });
  return `M${x0} ${y0}A${R} ${R} 0 0 1 ${x1} ${y1}${head.join("")}`;
}

/** Cycle d'amélioration continue (maquette Arkolia) : quatre étapes numérotées reliées par des arcs fléchés. */
export default function CaseCycle({ center, note, steps }: Pick<Cycle, "center" | "note" | "steps">) {
  return (
    <div className={styles.cycle} data-in>
      <svg className={styles.arrows} viewBox={`0 0 ${2 * R} ${2 * R}`} aria-hidden="true">
        {[0, 90, 180, 270].map((d) => (
          <path key={d} d={arrow(d)} />
        ))}
      </svg>
      <div className={styles.cycleCenter}>
        <p className={styles.cycleTitle}>
          {center.map((l, i) => (
            <span key={l}>{i ? " " : ""}{l}</span>
          ))}
        </p>
        <p className={styles.note}>{note}</p>
      </div>
      <ol className={styles.steps}>
        {steps.map((s, i) => (
          <li key={s.title} className={styles.step}>
            <span className={styles.num} aria-hidden="true">{`0${i + 1}.`}</span>
            <span className={styles.label}>
              <strong>{s.title}</strong>
              <span className={styles.note}>{s.note}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
