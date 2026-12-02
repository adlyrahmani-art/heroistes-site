import { existsSync } from "node:fs";
import { expect, test } from "vitest";
import { expertises, getCaseExtras, getCaseNav, getStaticCase, projects, staticCaseSlugs } from "@/content/cases";

const inPublic = (src: string) => existsSync(`public${src}`);

test("projets voisins : ordre du listing, en boucle, sans les projets pas encore terminés", () => {
  const ready = projects.filter((p) => !p.soon);
  const n = ready.length;
  ready.forEach((p, i) => {
    const nav = getCaseNav(p.slug)!;
    expect(nav.next.href).toBe(`/cas-clients/${ready[(i + 1) % n].slug}`);
    expect(nav.prev.href).toBe(`/cas-clients/${ready[(i + n - 1) % n].slug}`);
    expect(inPublic(nav.next.image)).toBe(true);
  });
  expect(getCaseNav("inconnu")).toBeUndefined();
});

test("résultats : 3 chiffres au plus, suffixes « + » ou « % »", () => {
  for (const { slug } of projects) {
    const r = getCaseExtras(slug).results;
    if (!r) continue;
    expect(r.stats.length).toBeLessThanOrEqual(3);
    expect(r.stats.length > 0 || !!r.statement).toBe(true);
    for (const s of r.stats) expect([undefined, "+", "%"]).toContain(s.suffix);
  }
  expect(getCaseExtras("inconnu")).toEqual({});
});

test("chaque projet du listing a sa carte, et au moins une expertise du filtre", () => {
  const keys = expertises.map((e) => e.key);
  for (const p of projects) {
    expect(inPublic(`/images/cases/card-${p.slug}.jpg`)).toBe(true);
    expect(p.tags.some((t) => t.key && keys.includes(t.key))).toBe(true);
  }
});

test("cas rédigés dans le code : présents au listing, images existantes", () => {
  for (const slug of staticCaseSlugs) {
    expect(projects.some((p) => p.slug === slug)).toBe(true);
    const srcs = JSON.stringify(getStaticCase(slug)).match(/\/images\/[^"]+/g) ?? [];
    expect(srcs.length).toBeGreaterThan(3);
    for (const src of srcs) expect(inPublic(src), src).toBe(true);
  }
});
