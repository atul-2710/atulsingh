import { PortfolioPage } from "@/components/shared/portfolio-page";
import { PublicationList } from "@/components/shared/publication-list";

import { getPublications } from "@/lib/data/publications";

export const dynamic = "force-dynamic";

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
