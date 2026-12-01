import type { NextConfig } from "next";

import { SITE_URL } from "./src/config/site";

const LEGACY_HOST = "ildiariodistorto\\.vercel\\.app";

const nextConfig: NextConfig = {
  experimental: {
    inlineCss: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    const paths = [
      "/",
      "/chi-sono",
      "/i-miei-scritti",
      "/scritto/:path*",
      "/privacy-policy",
      "/terms",
      "/login",
      "/area-riservata/:path*",
      "/ChiSono/:path*",
      "/Scritti/:path*",
      "/AggiungiScritto/:path*",
      "/es/:path*",
      "/en/:path*",
    ];

    return paths.map((source) => ({
      source,
      has: [
        {
          type: "host" as const,
          value: LEGACY_HOST,
        },
      ],
      destination: `${SITE_URL}${source}`,
      permanent: true,
    }));
  },
};

export default nextConfig;
