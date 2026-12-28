import type { Metadata } from "next";

import { PortfolioPage } from "@/components/shared/portfolio-page";

export const metadata: Metadata = {
  title: "About | Atul Singh",
  description: "My journey through engineering, education, experience and continuous learning.",
};

export default function AboutPage() {
  return (
    <PortfolioPage
      title="About"
      description="My journey through engineering, education, experience and continuous learning."
    />
  );
}
