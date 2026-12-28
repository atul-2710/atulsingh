import type { Metadata } from "next";

import { PortfolioPage } from "@/components/shared/portfolio-page";

export const metadata: Metadata = {
  title: "Uses | Atul Singh",
  description: "The tools, hardware and software behind my work.",
};

export default function UsesPage() {
  return (
    <PortfolioPage title="Uses" description="The tools, hardware and software behind my work." />
  );
}
