import { ORG } from "@/data/site";

/**
 * The site's public address, used for canonical links, the sitemap and share previews.
 * Change it here (and in public/sitemap.xml and public/robots.txt) when a custom domain is connected.
 */
export const SITE_URL = "https://cousnsellingseries.lovable.app";

/** 1200×630 share image in public/; regenerate it when the mark or tagline changes. */
export const OG_IMAGE = "/og.png";

/** Head tags for a page: title, description, canonical link and share previews. */
export function seo({ title, description, path, noindex = false }: { title: string; description: string; path: string; noindex?: boolean }) {
  const url = SITE_URL + path;
  const image = SITE_URL + OG_IMAGE;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(noindex ? [{ name: "robots", content: "noindex" }] : []),
      { property: "og:site_name", content: ORG.fullName },
      { property: "og:locale", content: "ar_EG" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: `${ORG.fullName}: افهم نفسك. تعلّم بوعي. اختر مستقبلك.` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
  };
}
