import type { MetadataRoute } from "next";

import { indexablePaths, isIndexingEnabled, siteUrl } from "@/lib/config/seo";

import { getProjectCards, getArticleCards } from "@/lib/data/publications";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!isIndexingEnabled()) {
    return [];
  }

  const staticRoutes: MetadataRoute.Sitemap = indexablePaths.map((path) => ({
    url: new URL(path, siteUrl).href,
  }));

  const [projects, articles] = await Promise.all([
    getProjectCards({ limit: 20 }),
    getArticleCards(50),
  ]);

  const projectRoutes: MetadataRoute.Sitemap =
    projects.status === "success"
      ? projects.items.map((project) => ({
          url: new URL(`/work/${project.slug}`, siteUrl).href,
        }))
      : [];

  const articleRoutes: MetadataRoute.Sitemap =
    articles.status === "success"
      ? articles.items.map((article) => ({
          url: new URL(`/insights/${article.slug}`, siteUrl).href,
        }))
      : [];

  return [...staticRoutes, ...projectRoutes, ...articleRoutes];
}
