import { PortfolioPage } from "@/components/shared/portfolio-page";
import { ProjectGrid } from "@/components/work/project-grid";

import { getProjectCards } from "@/lib/data/publications";
import { getPageMetadata } from "@/lib/config/seo";

export const metadata = getPageMetadata("/work");

export const dynamic = "force-dynamic";

export default async function WorkPage() {
  const result = await getProjectCards();

  return (
    <PortfolioPage
      title="Work"
      description="A collection of things I have built, problems I have explored and lessons I have learned along the way."
    >
      <section aria-label="Projects" className="space-y-6">
        <ProjectGrid result={result} />
      </section>
    </PortfolioPage>
  );
}
