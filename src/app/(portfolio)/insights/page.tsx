import type { Metadata } from "next";

import { PortfolioPage } from "@/components/shared/portfolio-page";

export const metadata: Metadata = {
  title: "Insights | Atul Singh",
  description: "Technical articles, ideas and reflections on what I learn.",
};

export default function InsightsPage() {
  return (
    <PortfolioPage
      title="Insights"
      description="Technical articles, ideas and reflections on what I learn."
    />
  );
}
