import type { MetadataRoute } from "next";

import { SITE_URL } from "@/config/site";
import {
  alternatives,
  type Locale,
  locales,
  type PublicPage,
  publicPath,
} from "@/i18n/public";
import { availableLanguages, getPublicTales } from "@/i18n/public-db";

export const revalidate = 3600;
function absoluteAlternatives(
  page: PublicPage,
  available: readonly Locale[] = locales,
  id?: string
) {
  return Object.fromEntries(
    Object.entries(alternatives(page, available, id)).map(([language, url]) => [
      language,
      `${SITE_URL}${url}`,
    ])
  );
}
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ["home", "writings", "privacy", "terms"] as const;
  const staticPages: MetadataRoute.Sitemap = locales.flatMap((locale) =>
    pages.map((page) => ({
      url: `${SITE_URL}${publicPath(locale, page)}`,
      alternates: { languages: absoluteAlternatives(page) },
      changeFrequency:
        page === "writings"
          ? ("weekly" as const)
          : page === "home"
            ? ("monthly" as const)
            : ("yearly" as const),
      priority: page === "home" ? 1 : page === "writings" ? 0.9 : 0.2,
    }))
  );
  try {
    const tales = await getPublicTales();
    const talePages: MetadataRoute.Sitemap = tales.flatMap((tale) => {
      const id = tale._id.toString();
      const available = availableLanguages(tale);
      return available.map((locale) => ({
        url: `${SITE_URL}${publicPath(locale, "writing", id)}`,
        alternates: {
          languages: absoluteAlternatives("writing", available, id),
        },
        lastModified:
          locale === "it" && tale.updatedAt
            ? new Date(tale.updatedAt)
            : undefined,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      }));
    });
    return [...staticPages, ...talePages];
  } catch (error) {
    console.error("Sitemap: could not read writings", error);
    return staticPages;
  }
}
