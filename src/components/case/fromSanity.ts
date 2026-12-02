import { clean, editAttr } from "@/sanity/lib/clean";
import { imageUrl } from "@/sanity/lib/image";
import type { CaseIntroData } from "./CaseIntro";
import type { CaseHeroData } from "./CaseHero";
import type { CaseData, CaseDoc } from "./caseTypes";

/** En-tête depuis Sanity. Logo : celui de l'en-tête (forme libre) s'il existe, sinon celui de la carte, dans un disque. */
export function heroFromSanity(c: CaseData, doc: CaseDoc): CaseHeroData {
  const hero = c.detailHero;
  // Fond : celui de la page détail, sinon le fond flouté de la carte
  const own = !!hero?.background?.asset;
  const bg = own ? hero.background : c.background;
  const bgSrc = imageUrl(bg, 1920, 883);
  const free = hero?.logo?.asset ? hero.logo : undefined;
  const dims = free?.asset?.metadata?.dimensions;
  const w = Math.round(dims?.width ?? 200);
  const h = Math.round(dims?.height ?? 80);
  // Logo libre : PNG transparent découpé à 1:1 dans la maquette 1920, servi à sa taille native (sans recadrage)
  const freeSrc = free ? imageUrl(free, w) : null;
  const discSrc = free ? null : imageUrl(c.logo, 248, 248);
  return {
    name: c.clientName,
    nameLine2: hero?.nameLine2,
    subtitle: hero?.subtitle ?? [],
    intro: hero?.intro,
    highlights: (hero?.highlights?.length ? hero.highlights : c.highlights) ?? [],
    background: bgSrc ? { src: bgSrc, alt: clean(bg?.alt) ?? "", edit: editAttr(doc, own ? "detailHero.background" : "background") } : undefined,
    logo: freeSrc
      ? { src: freeSrc, alt: clean(free?.alt) ?? "", w, h, edit: editAttr(doc, "detailHero.logo") }
      : discSrc
        ? { src: discSrc, alt: clean(c.logo?.alt) ?? "", w: 123, h: 123, disc: true, edit: editAttr(doc, "logo") }
        : undefined,
  };
}

export function introFromSanity(intro: NonNullable<CaseData["detailIntro"]>, doc: CaseDoc): CaseIntroData {
  const src = imageUrl(intro.image, 2650, 952);
  return {
    title: intro.title ?? [],
    text: intro.text,
    image: src ? { src, alt: clean(intro.image?.alt) ?? "", edit: editAttr(doc, "detailIntro.image") } : undefined,
  };
}
