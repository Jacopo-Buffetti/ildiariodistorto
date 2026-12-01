import "@/app/globals.css";

import type { Metadata } from "next";
import { Patrick_Hand, Poppins } from "next/font/google";

import { SITE_URL } from "@/config/site";
import { languageTags, type Locale, messages, ogLocales } from "@/i18n/public";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal"],
  display: "swap",
});

const poppinsItalic = Poppins({
  variable: "--font-poppins-italic",
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["italic"],
  display: "swap",
  preload: false,
});

const patrickHand = Patrick_Hand({
  variable: "--font-patrick-hand",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export function siteMetadata(locale: Locale): Metadata {
  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: "Il Diario Distorto",
      template: "%s | Il Diario Distorto",
    },
    description: messages[locale].description,
    openGraph: {
      type: "website",
      locale: ogLocales[locale],
      siteName: "Il Diario Distorto",
      title: "Il Diario Distorto",
      description: messages[locale].description,
      images: ["/assets/immagine_copertina_home.png"],
    },
    icons: { icon: "/favicon.ico" },
  };
}

export default function SiteDocument({
  children,
  locale,
}: Readonly<{
  children: React.ReactNode;
  locale: Locale;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang={languageTags[locale]}
      className={`${poppins.variable} ${poppinsItalic.variable} ${patrickHand.variable} h-full antialiased`}
    >
      <body suppressHydrationWarning className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
