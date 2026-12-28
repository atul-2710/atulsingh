import type { MetadataRoute } from "next";

import { indexablePaths, isIndexingEnabled, siteUrl } from "@/lib/config/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexingEnabled()) {
    return [];
  }

  return indexablePaths.map((path) => ({
    url: new URL(path, siteUrl).href,
  }));
}
