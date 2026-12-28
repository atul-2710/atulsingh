import { PortfolioPage } from "@/components/shared/portfolio-page";
import { getPageMetadata } from "@/lib/config/seo";
export const metadata = getPageMetadata("/lab");

export default function LabPage() {
  return (
    <PortfolioPage
      title="Lab"
      description="Experiments, prototypes and creative explorations in technology."
    />
  );
}
