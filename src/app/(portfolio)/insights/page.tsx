import { PortfolioPage } from "@/components/shared/portfolio-page";
import { ArticleList } from "@/components/insights/article-list";

import { getArticleCards } from "@/lib/data/publications";
import { getPageMetadata } from "@/lib/config/seo";

export const metadata = getPageMetadata("/insights");

export const dynamic = "force-dynamic";

export default async function InsightsPage() {
  const result = await getArticleCards();

  return (
    <PortfolioPage
      title="Insights"
      description="Notes on software, engineering, experiments and the things I learn along the way."
    >
      <div className="space-y-12">
        <section aria-labelledby="latest-writing" className="space-y-6 border-t pt-10">
          <h2 id="latest-writing" className="portfolio-heading">
            Latest writing
          </h2>

          <ArticleList result={result} />
        </section>
      </div>
    </PortfolioPage>
  );
}
