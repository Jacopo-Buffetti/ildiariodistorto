import type { Metadata } from "next";

import {
  alternatives,
  type Locale,
  messages,
  ogLocales,
  publicPath,
} from "@/i18n/public";
export function homeMetadata(locale: Locale, about = false): Metadata {
  return {
    ...(about ? { title: messages[locale].about } : {}),
    description: messages[locale].description,
    alternates: {
      canonical: publicPath(locale, "home"),
      languages: alternatives("home"),
    },
    openGraph: {
      type: "website",
      locale: ogLocales[locale],
      siteName: "Il Diario Distorto",
      title: "Il Diario Distorto",
      description: messages[locale].description,
      url: publicPath(locale, "home"),
      images: ["/assets/immagine_copertina_home.png"],
    },
  };
}
