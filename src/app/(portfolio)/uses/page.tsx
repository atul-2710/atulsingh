import { PortfolioPage } from "@/components/shared/portfolio-page";
import { getPageMetadata } from "@/lib/config/seo";
export const metadata = getPageMetadata("/uses");

export default function UsesPage() {
  return (
    <PortfolioPage title="Uses" description="The tools, hardware and software behind my work." />
  );
}
