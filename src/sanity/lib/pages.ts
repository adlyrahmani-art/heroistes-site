import { projectFromSanity, type Project } from "@/content/cases";
import { cachedFetch, getDynamicFetchOptions } from "./live";
import { AGENCE_QUERY, CASES_PAGE_QUERY, EXPERTISE_NAMES_QUERY, EXPERTISE_QUERY } from "./queries";
import type {
  AGENCE_QUERY_RESULT,
  CASES_PAGE_QUERY_RESULT,
  EXPERTISE_NAMES_QUERY_RESULT,
  EXPERTISE_QUERY_RESULT,
} from "../../../sanity.types";

/** Page « Cas clients » : en-tête, et projets dans l'ordre choisi dans le Studio. */
export async function getCasesPage() {
  const options = await getDynamicFetchOptions();
  const { data } = await cachedFetch({ query: CASES_PAGE_QUERY, ...options });
  const page = data as CASES_PAGE_QUERY_RESULT;
  const projects: Project[] = (page?.cases ?? []).flatMap((c) => (c?.slug ? [projectFromSanity(c)] : []));
  return { page, projects };
}

export async function getExpertise(id: string) {
  const options = await getDynamicFetchOptions();
  const { data } = await cachedFetch({ query: EXPERTISE_QUERY, params: { id }, ...options });
  return data as EXPERTISE_QUERY_RESULT;
}

/** Noms des expertises, par identifiant de document. */
export async function getExpertiseNames() {
  const options = await getDynamicFetchOptions();
  const { data } = await cachedFetch({ query: EXPERTISE_NAMES_QUERY, ...options });
  return new Map((data as EXPERTISE_NAMES_QUERY_RESULT).map((e) => [e._id.replace(/^drafts\./, ""), e.name ?? ""]));
}

export async function getAgence() {
  const options = await getDynamicFetchOptions();
  const { data } = await cachedFetch({ query: AGENCE_QUERY, ...options });
  return data as AGENCE_QUERY_RESULT;
}
