import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PortfolioPage } from "@/components/shared/portfolio-page";

export default function ProjectNotFound() {
  return (
    <PortfolioPage
      title="Project not found"
      description="This project does not exist or is not currently available as a published case study."
    >
      <Link
        href="/work"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to work
      </Link>
    </PortfolioPage>
  );
}
