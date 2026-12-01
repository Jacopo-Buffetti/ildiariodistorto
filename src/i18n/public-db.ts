import { cache } from "react";

import connectDB from "@/api/lib/connect-db";
import { Tale } from "@/api/Models/Tales";
import type { TaleTranslations } from "@/i18n/translations";

import type { Locale } from "./public";

export type PublicTale = {
  _id: { toString(): string } | string;
  title?: string;
  description?: string;
  type?: string | null;
  published?: boolean;
  updatedAt?: Date | string;
  CoverImage?: { url?: string; path?: string; relativePath?: string };
  translations?: TaleTranslations;
};

// The original APIs intentionally exclude translations. Only server-side readers opt in.
export async function getPublicTales(): Promise<PublicTale[]> {
  await connectDB();
  const result = await Tale.find({ published: true })
    .select("+translations")
    .sort({ order: 1, _id: -1 })
    .lean()
    .exec();
  return result as unknown as PublicTale[];
}
export const getPublicTale = cache(
  async (id: string): Promise<PublicTale | null> => {
    if (!/^[a-fA-F0-9]{24}$/.test(id)) return null;
    await connectDB();
    const result = await Tale.findOne({ _id: id, published: true })
      .select("+translations")
      .lean()
      .exec();
    return result as unknown as PublicTale | null;
  }
);
export function localizedTale(tale: PublicTale, locale: Locale) {
  if (tale.published !== true) return null;
  if (locale === "it")
    return { title: tale.title ?? "", description: tale.description ?? "" };
  const translation = tale.translations?.[locale];
  if (
    !translation?.published ||
    !translation.title?.trim() ||
    !translation.description?.trim()
  )
    return null;
  return { title: translation.title, description: translation.description };
}
export function availableLanguages(tale: PublicTale): Locale[] {
  const languages: Locale[] = ["it", "es", "en"];
  return languages.filter((locale) => localizedTale(tale, locale) !== null);
}
