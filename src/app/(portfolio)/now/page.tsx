import { PortfolioPage } from "@/components/shared/portfolio-page";
import { getPageMetadata } from "@/lib/config/seo";
export const metadata = getPageMetadata("/now");

export default function NowPage() {
  return (
    <PortfolioPage
      title="Now"
      description="What I am learning, building and exploring right now."
    />
  );
}
