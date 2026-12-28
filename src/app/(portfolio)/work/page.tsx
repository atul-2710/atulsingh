import type { Metadata } from "next";

import { PortfolioPage } from "@/components/shared/portfolio-page";

export const metadata: Metadata = {
  title: "Work | Atul Singh",
  description: "Selected engineering projects and their technical stories.",
};

export default function WorkPage() {
  return (
    <PortfolioPage
      title="Work"
      description="Selected engineering projects and their technical stories."
    />
  );
}
