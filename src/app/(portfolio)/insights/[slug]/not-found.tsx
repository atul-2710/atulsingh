import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { PortfolioPage } from "@/components/shared/portfolio-page";

export default function ArticleNotFound() {
  return (
    <PortfolioPage
      title="Article not found"
      description="This article does not exist or is not currently available as a published article."
    >
      <Link
        href="/insights"
        className="inline-flex min-h-11 items-center gap-2 text-brand hover:underline"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to insights
      </Link>
    </PortfolioPage>
  );
}
