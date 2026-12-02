import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PortableBody from "@/components/PortableBody";
import CaseEffects from "@/components/case/CaseEffects";
import CaseHero from "@/components/case/CaseHero";
import CaseIntro from "@/components/case/CaseIntro";
import CaseChallenge from "@/components/case/CaseChallenge";
import CaseChapter from "@/components/case/CaseChapter";
import CaseResults from "@/components/case/CaseResults";
import CaseCta from "@/components/case/CaseCta";
import CaseSections from "@/components/case/CaseSections";
import { heroFromSanity, introFromSanity } from "@/components/case/fromSanity";
import { getCaseExtras, getCaseNav, getProject, getStaticCase, staticCaseSlugs, type StaticCase } from "@/content/cases";
import styles from "@/components/case/Case.module.css";
import { client } from "@/sanity/lib/client";
import { clean } from "@/sanity/lib/clean";
import { imageUrl } from "@/sanity/lib/image";
import { cachedFetch, getDynamicFetchOptions } from "@/sanity/lib/live";
import { CASE_STUDY_QUERY, CASE_SLUGS_QUERY, CONTACT_LEAD_QUERY } from "@/sanity/lib/queries";
import type {
  CASE_STUDY_QUERY_RESULT,
  CASE_SLUGS_QUERY_RESULT,
  CONTACT_LEAD_QUERY_RESULT,
} from "../../../../../sanity.types";

export async function generateStaticParams() {
  const slugs: CASE_SLUGS_QUERY_RESULT = await client.fetch(CASE_SLUGS_QUERY);
  const all = new Set([...staticCaseSlugs, ...slugs.flatMap((s) => (s.slug ? [s.slug] : []))]);
  return [...all].map((slug) => ({ slug }));
}

async function getCase(slug: string) {
  const options = await getDynamicFetchOptions();
  const { data } = await cachedFetch({ query: CASE_STUDY_QUERY, params: { slug }, ...options });
  return data as CASE_STUDY_QUERY_RESULT;
}

async function getLead() {
  const options = await getDynamicFetchOptions();
  const { data } = await cachedFetch({ query: CONTACT_LEAD_QUERY, ...options });
  return (data as CONTACT_LEAD_QUERY_RESULT)?.contactLead?.lead ?? [];
}

export async function generateMetadata({ params }: PageProps<"/cas-clients/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const local = getStaticCase(slug);
  if (local) {
    const { title, description } = local.seo;
    const images = [{ url: `/images/cases/card-${slug}.jpg`, width: 780, height: 500, alt: local.name }];
    return {
      title,
      description,
      openGraph: { title, description, type: "article", images },
      twitter: { card: "summary_large_image", title, description, images },
    };
  }
  const c = await getCase(slug);
  if (!c) return {};
  const title = clean(c.seo?.title) || clean(c.title) || clean(c.clientName) || "Cas client";
  const description = clean(c.seo?.description) || clean(c.question) || undefined;
  const image = imageUrl(c.seo?.image ?? c.image, 1200, 630);
  const images = image ? [{ url: image, alt: title }] : undefined;
  return {
    title,
    description,
    openGraph: { title, description, type: "article", ...(images && { images }) },
    twitter: { card: "summary_large_image", title, description, ...(images && { images }) },
  };
}

/**
 * Navigation « bloquante » assumée (insight dev « instant-shell-url-data ») : tous les slugs sont
 * prérendus (generateStaticParams), la page n'a donc rien à diffuser en différé. Lire les params
 * sous <Suspense> ferait servir un slug inconnu en 200 + noindex (notFound() après l'envoi de la
 * coquille) au lieu d'une vraie 404 ; on garde la 404 et on sort la route de la validation.
 */
export const instant = false;

/**
 * Page détail cas client (maquettes « Cas 1 _ Pranéo Intro » et « Cas 1 _ Pranéo détails ») : en-tête
 * sombre, premiers résultats, puis sections claires traversées par le trait central. Le header passe du blanc à l'encre en quittant l'en-tête et
 * redevient blanc sur les sections sombres de fin (CaseEffects).
 * Un cas sans contenu « Page détail » affiche son corps de texte historique.
 */
export default async function CaseStudyPage({ params }: PageProps<"/cas-clients/[slug]">) {
  const { slug } = await params;
  const local = getStaticCase(slug);
  if (local) return <StaticCasePage slug={slug} c={local} lead={await getLead()} />;

  const [c, lead] = await Promise.all([getCase(slug), getLead()]);
  if (!c) notFound();

  const doc = { _id: clean(c._id), _type: clean(c._type) };
  const chapters = c.chapters ?? [];
  const hasDetail = !!(c.detailIntro || c.challenge || chapters.length);
  // Sections de fin (contenu statique provisoire, futur Sanity) : rendues seulement si le slug en a
  const key = clean(c.slug) || slug;
  const extras = getCaseExtras(key);
  const nav = getCaseNav(key);

  return (
    <>
      <SiteHeader anchorBase="/" />
      <main>
        <CaseEffects />
        <CaseHero hero={heroFromSanity(c, doc)} tags={getProject(key)?.tags} tagsGap={extras.tagsGap} />
        {extras.results && <CaseResults results={extras.results} />}
        <div
          className={styles.light}
          style={{ ...(extras.endGap && { "--end-gap": extras.endGap }) } as CSSProperties}
          data-reveal
          data-case-light
        >
          <span className={styles.axis} aria-hidden="true" />
          {c.detailIntro && <CaseIntro intro={introFromSanity(c.detailIntro, doc)} />}
          {c.challenge && <CaseChallenge challenge={{ ...c.challenge, ...extras.challenge }} />}
          {chapters.map((ch, i) => (
            <CaseChapter key={clean(ch._key)} chapter={ch} doc={doc} layout={extras.chapters?.[i]} />
          ))}
          {!hasDetail && !!c.body?.length && (
            <div className={`${styles.section} ${styles.body}`}>
              <PortableBody value={c.body} />
            </div>
          )}
        </div>
        {(extras.cta || nav) && <CaseCta cta={extras.cta} nav={nav} />}
      </main>
      <SiteFooter lead={lead} staticTone="light" flat hideTitle={!!extras.cta} />
    </>
  );
}

/** Même mise en page pour un cas rédigé dans le code (pas encore dans Sanity). */
function StaticCasePage({ slug, c, lead }: { slug: string; c: StaticCase; lead: string[] }) {
  const { background, logo, subtitle, intro, ...layout } = c.hero;
  return (
    <>
      <SiteHeader anchorBase="/" />
      <main>
        <CaseEffects />
        <CaseHero
          hero={{ name: c.name, subtitle, intro, background: { src: background, alt: "" }, logo, layout }}
          tags={getProject(slug)?.tags}
          tagsGap={c.tagsGap}
        />
        {c.results && <CaseResults results={c.results} />}
        <div
          className={styles.light}
          style={{ ...(c.endGap && { "--end-gap": c.endGap }) } as CSSProperties}
          data-reveal
          data-case-light
        >
          <span className={styles.axis} aria-hidden="true" />
          <CaseIntro intro={c.intro} />
          <CaseChallenge challenge={c.challenge} />
          <CaseSections sections={c.sections} />
        </div>
        <CaseCta cta={c.cta} nav={getCaseNav(slug)} />
      </main>
      <SiteFooter lead={lead} staticTone="light" flat hideTitle={!!c.cta} />
    </>
  );
}
