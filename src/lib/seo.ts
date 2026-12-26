import { ORG } from "@/data/site";
import { ORG_EN } from "@/data/en";

/**
 * The site's public address, used for canonical links, the sitemap and share previews.
 * Change it here (and in public/sitemap.xml and public/robots.txt) when a custom domain is connected.
 */
export const SITE_URL = "https://cousnsellingseries.lovable.app";

/** 1200×630 share image in public/; regenerate it when the mark or tagline changes. */
export const OG_IMAGE = "/og.png";

/** Pages that exist in both languages: Arabic path → English path. Both get hreflang links. */
export const LANGUAGE_PAIRS: Record<string, string> = { "/": "/en" };

/** Head tags for a page: title, description, canonical link, share previews and language alternates. */
export function seo({ title, description, path, noindex = false, lang = "ar" }: { title: string; description: string; path: string; noindex?: boolean; lang?: "ar" | "en" }) {
  const url = SITE_URL + path;
  const image = SITE_URL + OG_IMAGE;
  const en = lang === "en";
  const arPath = en ? Object.keys(LANGUAGE_PAIRS).find((k) => LANGUAGE_PAIRS[k] === path) : path;
  const enPath = en ? path : LANGUAGE_PAIRS[path];
  const alternates = arPath !== undefined && enPath !== undefined
    ? [
        { rel: "alternate", hrefLang: "ar", href: SITE_URL + arPath },
        { rel: "alternate", hrefLang: "en", href: SITE_URL + enPath },
        { rel: "alternate", hrefLang: "x-default", href: SITE_URL + arPath },
      ]
    : [];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(noindex ? [{ name: "robots", content: "noindex" }] : []),
      { property: "og:site_name", content: en ? ORG_EN.fullName : ORG.fullName },
      { property: "og:locale", content: en ? "en_GB" : "ar_EG" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: en ? `${ORG_EN.fullName} logo` : `${ORG.fullName}: افهم نفسك. تعلّم بوعي. اختر مستقبلك.` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }, ...alternates],
  };
}
