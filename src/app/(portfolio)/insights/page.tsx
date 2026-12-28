import { PortfolioPage } from "@/components/shared/portfolio-page";
import { PublicationList } from "@/components/shared/publication-list";
import { getPageMetadata } from "@/lib/config/seo";
import { getPublications } from "@/lib/data/publications";

export const dynamic = "force-dynamic";
export const metadata = getPageMetadata("/insights");
export default async function InsightsPage() {
  const result = await getPublications("article");

  return (
    <PortfolioPage
      title="Insights"
      description="Technical articles, ideas, reflections and lessons from my engineering journey."
    >
      <PublicationList
        result={result}
        emptyMessage="Published articles and technical insights will appear here."
      />
    </PortfolioPage>
  );
}
