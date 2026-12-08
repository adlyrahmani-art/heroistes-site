import { describe, expect, it } from "vitest";
import { expertiseHref, expertisePages } from "@/content/expertises";
import { navigation } from "@/content/navigation";
import { EXPERTISE_IDS } from "@/sanity/documentRules";
import { existsSync } from "node:fs";

describe("pages Expertises", () => {
  it("correspondent au sous-menu et au Studio, dans le même ordre", () => {
    const links = navigation.find((n) => n.key === "expertises")?.links ?? [];
    expect(links.map((l) => l.href)).toEqual(expertisePages.map((e) => expertiseHref(e.slug)));
    expect(EXPERTISE_IDS.map(([slug]) => slug)).toEqual(expertisePages.map((e) => e.slug));
  });

  it.each(expertisePages)("$slug : la route existe", (e) => {
    expect(existsSync(`src/app/(site)/${e.slug}/page.tsx`)).toBe(true);
  });
});
