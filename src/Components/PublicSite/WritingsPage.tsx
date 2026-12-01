import type { Metadata } from "next";

import Footer from "@/Components/Footer/Footer";
import HomeLatestWritings from "@/Components/HomeLatestWritings/HomeLatestWritings";
import HomeQuoteBox from "@/Components/HomeQuoteBox/HomeQuoteBox";
import Menu from "@/Components/Manu/Menu";
import PageHero from "@/Components/PageHero/PageHero";
import {
  alternatives,
  type Locale,
  messages,
  ogLocales,
  publicPath,
} from "@/i18n/public";
import { getPublicTales, localizedTale } from "@/i18n/public-db";

const fallbackImages = [
  "/assets/piuma_tavolo.png",
  "/assets/taccuino.png",
  "/assets/candela.png",
];
export function writingsMetadata(locale: Locale): Metadata {
  const m = messages[locale];
  return {
    title: m.writings,
    description: m.writingsDescription,
    alternates: {
      canonical: publicPath(locale, "writings"),
      languages: alternatives("writings"),
    },
    openGraph: {
      type: "website",
      locale: ogLocales[locale],
      title: m.writings,
      description: m.writingsDescription,
      url: publicPath(locale, "writings"),
      images: ["/assets/immagine_copertina_home.png"],
    },
  };
}
export default async function WritingsPage({ locale }: { locale: Locale }) {
  const tales = await getPublicTales();
  const homeCards = tales.flatMap((item, index) => {
    const translated = localizedTale(item, locale);
    if (!translated) return [];
    const taleId = item._id.toString();
    return [
      {
        key: taleId,
        taleId,
        imageUrl:
          item.CoverImage?.url || fallbackImages[index % fallbackImages.length],
        typeText: translated.description,
        type: item.type ?? null,
        titleText: translated.title.trim() || messages[locale].untitled,
      },
    ];
  });
  return (
    <>
      <Menu locale={locale} page="writings" />
      <PageHero locale={locale} />
      <HomeQuoteBox locale={locale} />
      <HomeLatestWritings homeCards={homeCards} locale={locale} />
      <Footer locale={locale} />
    </>
  );
}
