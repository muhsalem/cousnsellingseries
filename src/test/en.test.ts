import { describe, expect, it } from "vitest";
import { formatDateEn } from "@/data/en";
import { seo, SITE_URL } from "@/lib/seo";

const alternates = (links: { rel: string; hrefLang?: string; href: string }[]) =>
  Object.fromEntries(links.filter((l) => l.rel === "alternate").map((l) => [l.hrefLang, l.href]));

describe("English version", () => {
  it("formats cohort dates in English without depending on the locale", () => {
    expect(formatDateEn("2027-01-09")).toBe("9 January 2027");
    expect(formatDateEn("")).toBe("");
  });

  it("pairs the Arabic home page and /en with hreflang links both ways", () => {
    const ar = alternates(seo({ title: "t", description: "d", path: "/" }).links);
    const en = alternates(seo({ title: "t", description: "d", path: "/en", lang: "en" }).links);
    const expected = { ar: `${SITE_URL}/`, en: `${SITE_URL}/en`, "x-default": `${SITE_URL}/` };
    expect(ar).toEqual(expected);
    expect(en).toEqual(expected);
  });

  it("adds no alternates to pages that exist only in Arabic, and English share tags to /en", () => {
    expect(alternates(seo({ title: "t", description: "d", path: "/library" }).links)).toEqual({});
    const meta = seo({ title: "t", description: "d", path: "/en", lang: "en" }).meta;
    expect(meta).toContainEqual({ property: "og:locale", content: "en_GB" });
  });
});
