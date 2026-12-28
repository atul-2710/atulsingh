import { getPageMetadata } from "@/lib/config/seo";

import { PortfolioPage } from "@/components/shared/portfolio-page";
export const metadata = getPageMetadata("/about");

export default function AboutPage() {
  return (
    <PortfolioPage
      title="About"
      description="My journey through engineering, education, experience and continuous learning."
    />
  );
}
