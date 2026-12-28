import Link from "next/link";
import { ArrowUpRight, FlaskConical } from "lucide-react";

import { PortfolioPage } from "@/components/shared/portfolio-page";
import { ExperimentCard } from "@/components/lab/experiment-card";

import { experiments } from "@/lib/config/lab";
import { getPageMetadata } from "@/lib/config/seo";

export const metadata = getPageMetadata("/lab");

export default function LabPage() {
  const interactiveExperiments = experiments.filter(
    (experiment) => experiment.status === "interactive" && experiment.href !== null,
  );

  const plannedExperiments = experiments.filter((experiment) => experiment.status === "planned");

  return (
    <PortfolioPage
      title="Lab"
      description="Experiments, prototypes, mathematical explorations and unconventional ideas."
    >
      <div className="space-y-12">
        <section aria-labelledby="lab-introduction" className="max-w-3xl space-y-5">
          <div className="flex items-center gap-3">
            <FlaskConical className="size-5 text-brand" aria-hidden="true" />

            <p className="portfolio-label">The experimental space</p>
          </div>

          <h2 id="lab-introduction" className="text-3xl font-semibold tracking-tight sm:text-5xl">
            Curiosity has no limits.
          </h2>

          <p className="portfolio-copy text-lg">
            A space for testing ideas, exploring concepts and building things simply to understand
            how they work.
          </p>

          <p className="portfolio-copy">
            Unlike my larger engineering projects, these experiments focus on exploration, learning
            and creative problem-solving.
          </p>
        </section>

        <section aria-labelledby="interactive-experiments" className="space-y-6 border-t pt-10">
          <h2 id="interactive-experiments" className="portfolio-heading">
            Interactive experiments
          </h2>

          <p className="portfolio-copy">Explore working demonstrations directly in your browser.</p>

          <div className="grid gap-5 md:grid-cols-2">
            {interactiveExperiments.map((experiment) => (
              <ExperimentCard key={experiment.id} experiment={experiment} />
            ))}
          </div>
        </section>

        <section aria-labelledby="planned-experiments" className="space-y-6 border-t pt-10">
          <h2 id="planned-experiments" className="portfolio-heading">
            On the drawing board
          </h2>

          <p className="portfolio-copy">
            Ideas and concepts waiting to be explored in future development sessions.
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            {plannedExperiments.map((experiment) => (
              <ExperimentCard key={experiment.id} experiment={experiment} />
            ))}
          </div>
        </section>

        <section
          aria-labelledby="beyond-experiments"
          className="space-y-5 rounded-xl border bg-card p-6"
        >
          <h2 id="beyond-experiments" className="text-xl font-semibold">
            Beyond experiments
          </h2>

          <p className="text-sm leading-relaxed text-muted-foreground">
            Explore my larger engineering projects and detailed technical case studies through the
            Work section.
          </p>

          <Link
            href="/work"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
          >
            Explore my work
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </section>
      </div>
    </PortfolioPage>
  );
}
