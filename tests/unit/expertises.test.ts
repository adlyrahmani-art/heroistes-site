import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getProject } from "@/content/cases/listing";
import { expertiseHref, expertisePages } from "@/content/expertises";
import { navigation } from "@/content/navigation";

describe("pages Expertises", () => {
  it("correspondent au sous-menu, dans le même ordre", () => {
    const links = navigation.find((n) => n.key === "expertises")?.links ?? [];
    expect(links.map((l) => l.href)).toEqual(expertisePages.map((e) => expertiseHref(e.slug)));
  });

  it.each(expertisePages)("$slug : route, images et cas liés existent", (e) => {
    expect(existsSync(`src/app/(site)/${e.slug}/page.tsx`)).toBe(true);
    expect(existsSync(`public/images/expertises/${e.slug}.jpg`)).toBe(true);
    expect(existsSync(`public/images/expertises/${e.slug}-detail.jpg`)).toBe(true);
    for (const slug of e.cases) expect(getProject(slug), slug).toBeDefined();
    // ** ** toujours par paires
    expect(e.intro.split("**").length % 2).toBe(1);
  });
});
