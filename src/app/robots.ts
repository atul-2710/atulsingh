import type { MetadataRoute } from "next";

import { isIndexingEnabled, siteUrl } from "@/lib/config/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },

    ...(isIndexingEnabled()
      ? {
          sitemap: `${siteUrl}/sitemap.xml`,
        }
      : {}),
  };
}
