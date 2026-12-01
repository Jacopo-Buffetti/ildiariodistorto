import { z } from "zod";

export const translationLocales = ["es", "en"] as const;
export const TranslationLocaleSchema = z.enum(translationLocales);
export type TranslationLocale = z.infer<typeof TranslationLocaleSchema>;

export const TranslationSchema = z
  .object({
    title: z.string().trim().max(500),
    description: z.string().max(500000),
    published: z.boolean(),
  })
  .strict()
  .superRefine((value, ctx) => {
    if (value.published && !value.title) {
      ctx.addIssue({
        code: "custom",
        path: ["title"],
        message: "Inserisci un titolo prima di pubblicare.",
      });
    }
    if (
      value.published &&
      !value.description
        .replace(/<[^>]*>/g, "")
        .replace(/&nbsp;/gi, " ")
        .trim()
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["description"],
        message: "Inserisci un contenuto prima di pubblicare.",
      });
    }
  });

export type Translation = z.infer<typeof TranslationSchema>;
export type TaleTranslations = Partial<Record<TranslationLocale, Translation>>;

export const TranslationRequestSchema = z
  .object({
    locale: TranslationLocaleSchema,
    translation: TranslationSchema,
  })
  .strict();
