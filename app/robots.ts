import type { MetadataRoute } from "next";

import { SITE_URL } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: [
        "/area-riservata/",
        "/login",
        "/api/",
        // componenti nella cartella /pages che Next espone come pagine
        "/ChiSono/",
        "/Scritti/",
        "/AggiungiScritto/",
      ],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
