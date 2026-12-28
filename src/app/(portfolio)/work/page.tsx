import { PortfolioPage } from "@/components/shared/portfolio-page";
import { PublicationList } from "@/components/shared/publication-list";

import { getPublications } from "@/lib/data/publications";

export const dynamic = "force-dynamic";

export default async function WorkPage() {
  const result = await getPublications("project");

  return (
    <PortfolioPage
      title="Work"
      description="Selected engineering projects and their technical stories."
    >
      <PublicationList
        result={result}
        emptyMessage="Published projects will appear here as the portfolio grows."
      />
    </PortfolioPage>
  );
}
