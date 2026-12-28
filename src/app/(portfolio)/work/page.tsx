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
      <section aria-labelledby="projects-heading" className="space-y-6">
        <p className="portfolio-label">Selected engineering projects</p>

        <h2 id="projects-heading" className="portfolio-heading">
          Ideas made real.
        </h2>

        <ProjectGrid result={result} />
      </section>
    </PortfolioPage>
  );
}
