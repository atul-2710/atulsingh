import type { Metadata } from "next";

import { PortfolioPage } from "@/components/shared/portfolio-page";

export const metadata: Metadata = {
  title: "Lab | Atul Singh",
  description: "Experiments, prototypes and creative explorations in technology.",
};

export default function LabPage() {
  return (
    <PortfolioPage
      title="Lab"
      description="Experiments, prototypes and creative explorations in technology."
    />
  );
}
