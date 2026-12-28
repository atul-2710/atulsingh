import type { Metadata } from "next";

import { PortfolioPage } from "@/components/shared/portfolio-page";

export const metadata: Metadata = {
  title: "Now | Atul Singh",
  description: "What I am learning, building and exploring right now.",
};

export default function NowPage() {
  return (
    <PortfolioPage
      title="Now"
      description="What I am learning, building and exploring right now."
    />
  );
}
