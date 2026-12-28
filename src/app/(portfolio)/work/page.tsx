import { PortfolioPage } from "@/components/shared/portfolio-page";
import { PublicationList } from "@/components/shared/publication-list";

import { getPublications } from "@/lib/data/publications";
import { getPageMetadata } from "@/lib/config/seo";
export const dynamic = "force-dynamic";
export const metadata = getPageMetadata("/work");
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
