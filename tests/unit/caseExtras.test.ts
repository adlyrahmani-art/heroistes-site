import { expect, test } from "vitest";
import { ctaFromSanity, resultsFromSanity, sectionsFromSanity } from "@/components/case/fromSanity";
import { getCaseLayout, getCaseNav, type Project } from "@/content/cases";

const project = (slug: string, soon = false): Project => ({
  slug,
  name: slug,
  sector: "",
  subtitle: "",
  figure: { value: "", text: "" },
  tags: [],
  soon,
  nav: `/${slug}.png`,
});

test("projets voisins : ordre de la page Cas clients, en boucle, sans les projets pas encore terminés", () => {
  const list = [project("a"), project("b", true), project("c"), project("d")];
  expect(getCaseNav(list, "a")).toMatchObject({ prev: { href: "/cas-clients/d" }, next: { href: "/cas-clients/c" } });
  expect(getCaseNav(list, "c")).toMatchObject({ prev: { href: "/cas-clients/a" }, next: { href: "/cas-clients/d" } });
  expect(getCaseNav(list, "inconnu")).toBeUndefined();
  expect(getCaseNav([project("seul"), project("x", true)], "seul")).toBeUndefined();
});

test("résultats : « ≈ », suffixes et réglages du cas", () => {
  const r = resultsFromSanity(
    { _type: "caseResults", title: ["Les", "résultats"], stats: [{ _key: "a", _type: "caseStat", value: 30, approx: true, suffix: "+", text: "**x**" }] },
    getCaseLayout("arkolia"),
  )!;
  expect(r.stats[0]).toMatchObject({ value: 30, prefix: "≈", suffix: "+" });
  expect(r.background).toBeDefined();
  expect(resultsFromSanity(undefined, {})).toBeUndefined();
});

test("appel à l'action : passages turquoise entre ** **", () => {
  const c = ctaFromSanity({ _type: "caseCta", title: ["Vos **campagnes** doivent"], button: { label: "Go" } }, {})!;
  expect(c.title[0]).toEqual([{ text: "Vos " }, { text: "campagnes", accent: true }, { text: " doivent" }]);
  expect(c.button.href).toBe("#contact");
});

test("chapitres : réglages retrouvés par clé, valeurs par défaut sinon", () => {
  const [s] = sectionsFromSanity(
    [{ _key: "s1", _type: "caseSection", parts: [{ _key: "s1p1", _type: "caseText", text: "Bonjour", image: null, video: null }, { _key: "zz", _type: "caseText", text: "Ajouté", image: null, video: null }] }],
    { sections: { s1: { gap: 12 } }, parts: { s1p1: { gap: 5, width: 600 } } },
  ) as never as [{ gap: number; parts: { gap?: number; width?: number }[] }];
  expect(s.gap).toBe(12);
  expect(s.parts[0]).toMatchObject({ gap: 5, width: 600 });
  expect(s.parts[1].gap).toBeUndefined();
});
