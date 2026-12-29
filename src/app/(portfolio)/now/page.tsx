import Link from "next/link";

import { ArrowUpRight, CalendarDays, Target, Telescope } from "lucide-react";

import { PortfolioPage } from "@/components/shared/portfolio-page";
import { NowSection } from "@/components/now/now-section";

import { getNowContent } from "@/lib/data/now";
import { getPageMetadata } from "@/lib/config/seo";
import { formatPublicationDate } from "@/lib/content/reading";

export const metadata = getPageMetadata("/now");
export const dynamic = "force-dynamic";

export default async function NowPage() {
  const nowContent = await getNowContent();

  return (
    <PortfolioPage
      title="Now"
      description="A snapshot of my current pursuits, interests and priorities."
    >
      <div className="space-y-12">
        {/* Introduction */}

        <section aria-labelledby="now-introduction" className="max-w-3xl space-y-5">
          <p className="portfolio-label">A snapshot of my life</p>

          <h2 id="now-introduction" className="text-3xl font-semibold tracking-tight sm:text-5xl">
            What I&apos;m up to now.
          </h2>

          <p className="portfolio-copy text-lg">{nowContent.introduction}</p>

          <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays className="size-4" aria-hidden="true" />

            <span>Last updated</span>

            <time dateTime={nowContent.updatedAt} className="font-medium text-foreground">
              {formatPublicationDate(nowContent.updatedAt)}
            </time>
          </div>
        </section>

        {/* Current focus */}

        <section
          aria-labelledby="current-focus"
          className="space-y-5 rounded-2xl border bg-card p-6 sm:p-8"
        >
          <div className="flex items-center gap-3">
            <Target className="size-5 text-brand" aria-hidden="true" />

            <p className="portfolio-label">Current focus</p>
          </div>

          <h2 id="current-focus" className="text-2xl font-semibold tracking-tight sm:text-3xl">
            {nowContent.focus.title}
          </h2>

          <p className="max-w-3xl leading-relaxed text-muted-foreground">
            {nowContent.focus.description}
          </p>
        </section>

        {/* Current activities */}

        <div>
          {nowContent.sections.map((section) => (
            <NowSection key={section.id} section={section} />
          ))}
        </div>

        {/* Upcoming priorities */}

        <section aria-labelledby="on-my-horizon" className="space-y-6 border-t pt-10">
          <div className="flex items-center gap-3">
            <Telescope className="size-6 text-brand" aria-hidden="true" />

            <h2 id="on-my-horizon" className="portfolio-heading">
              On my horizon.
            </h2>
          </div>

          <p className="portfolio-copy">A few things I am looking forward to working towards.</p>

          <ul className="space-y-3">
            {nowContent.horizon.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-lg border bg-card p-4">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-brand" />

                <span className="text-sm leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Related content */}

        <section aria-labelledby="follow-the-journey" className="space-y-5 border-t pt-10">
          <h2 id="follow-the-journey" className="portfolio-heading">
            Follow the journey.
          </h2>

          <p className="portfolio-copy">
            Explore what I have built and what I have learned along the way.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/work"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
            >
              Explore my work
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>

            <Link
              href="/insights"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border bg-card px-4 py-3 text-sm font-medium hover:border-brand"
            >
              Read my insights
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        {/* Editorial note */}

        <aside aria-label="About this page" className="rounded-xl border bg-muted/40 p-6">
          <p className="text-sm leading-relaxed text-muted-foreground">{nowContent.closingNote}</p>
        </aside>
      </div>
    </PortfolioPage>
  );
}
