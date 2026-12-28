import Link from "next/link";

import { ArrowUpRight, CalendarDays, Laptop } from "lucide-react";

import { PortfolioPage } from "@/components/shared/portfolio-page";
import { ToolSection } from "@/components/uses/tool-section";

import { toolCategories, usesContent } from "@/lib/config/uses";

import { getPageMetadata } from "@/lib/config/seo";
import { formatPublicationDate } from "@/lib/content/reading";

export const metadata = getPageMetadata("/uses");

export default function UsesPage() {
  return (
    <PortfolioPage
      title="Uses"
      description="The tools, technologies and development environment behind the things I build."
    >
      <div className="space-y-12">
        <section aria-labelledby="uses-introduction" className="max-w-3xl space-y-5">
          <div className="flex items-center gap-3">
            <Laptop className="size-5 text-brand" aria-hidden="true" />

            <p className="portfolio-label">Behind the build</p>
          </div>

          <h2 id="uses-introduction" className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Tools of the trade.
          </h2>

          <p className="portfolio-copy text-lg">{usesContent.introduction}</p>

          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="size-4" aria-hidden="true" />

            <span>Last updated</span>

            <time dateTime={usesContent.updatedAt} className="font-medium text-foreground">
              {formatPublicationDate(usesContent.updatedAt)}
            </time>
          </div>
        </section>

        <nav aria-label="Tool categories" className="flex flex-wrap gap-2">
          {toolCategories.map((category) => (
            <a
              key={category.id}
              href={`#uses-${category.id}`}
              className="inline-flex min-h-11 items-center rounded-lg border bg-card px-4 py-2 text-sm hover:border-brand"
            >
              {category.title}
            </a>
          ))}
        </nav>

        {toolCategories.map((category) => (
          <ToolSection key={category.id} category={category} />
        ))}

        <aside
          aria-label="About this toolkit"
          className="space-y-4 rounded-xl border bg-muted/40 p-6"
        >
          <h2 className="text-lg font-semibold">Always evolving.</h2>

          <p className="text-sm leading-relaxed text-muted-foreground">{usesContent.closingNote}</p>

          <Link
            href="/work"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
          >
            See these tools in action
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </aside>
      </div>
    </PortfolioPage>
  );
}
