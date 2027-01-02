import type { ReactNode } from "react";
import Link from "next/link";

import { ArrowLeft } from "lucide-react";

import { hasSpotlight, Spotlight } from "@/components/spotlight/spotlight";

import { PageContainer } from "@/components/shared/page-container";

type PortfolioPageProps = {
  title: string;
  description: string;
  children?: ReactNode;
};

export function PortfolioPage({ title, description, children }: PortfolioPageProps) {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageContainer className="portfolio-page">
        {hasSpotlight(title) ? (
          <Spotlight page={title} description={description} />
        ) : (
          <header className="portfolio-page-header">
            <p className="portfolio-label">Atul Singh / Portfolio</p>

            <h1 className="portfolio-page-title">{title}</h1>

            <p className="portfolio-copy text-base sm:text-lg">{description}</p>
          </header>
        )}

        <div className="min-w-0 pt-8 sm:pt-12">
          {children ?? (
            <section
              aria-label="Content availability"
              className="portfolio-card max-w-prose space-y-3"
            >
              <h2 className="text-lg font-semibold">Content coming soon</h2>

              <p className="portfolio-copy text-sm">This section is currently being prepared.</p>
            </section>
          )}
        </div>

        <div className="mt-12 border-t pt-6 sm:mt-16">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-sm text-sm font-medium text-brand hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>
        </div>
      </PageContainer>
    </main>
  );
}
