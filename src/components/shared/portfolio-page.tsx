import type { ReactNode } from "react";
import Link from "next/link";

import { PageContainer } from "@/components/shared/page-container";

export function PortfolioPage({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageContainer className="portfolio-section space-y-8">
        <div className="space-y-4">
          <p className="portfolio-label">Atul Singh / Portfolio</p>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{title}</h1>
          <p className="portfolio-copy text-lg">{description}</p>
        </div>
        {children ?? (
          <section
            aria-label="Development status"
            className="max-w-prose space-y-3 rounded-xl border bg-card p-6 text-card-foreground"
          >
            <h2 className="text-lg font-semibold">Coming in v0.2 — Public Identity</h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              This section is under development. Full content will be added in the next release.
            </p>
          </section>
        )}
        <Link
          href="/"
          className="inline-block rounded-sm text-sm font-medium text-brand hover:underline"
        >
          Back to home
        </Link>
      </PageContainer>
    </main>
  );
}
