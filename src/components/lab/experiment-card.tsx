import Link from "next/link";
import type { LucideIcon } from "lucide-react";

import { ArrowUpRight, Sparkles, Image, Cpu, Brain, FlaskConical } from "lucide-react";

import type { Experiment } from "@/lib/config/lab";

const experimentIcons: Record<string, LucideIcon> = {
  "particle-field": Sparkles,
  "svd-image-compression": Image,
  "iot-simulator": Cpu,
  "ai-playground": Brain,
};

type ExperimentCardProps = {
  experiment: Experiment;
};

export function ExperimentCard({ experiment }: ExperimentCardProps) {
  const Icon = experimentIcons[experiment.id] ?? FlaskConical;

  const interactive = experiment.status === "interactive" && experiment.href !== null;

  return (
    <article
      className={`portfolio-card flex h-full flex-col gap-5 ${
        interactive ? "portfolio-card-interactive" : ""
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex size-12 items-center justify-center rounded-lg border bg-muted">
          <Icon className="size-6 text-brand" aria-hidden="true" />
        </div>

        <span
          className={`inline-flex items-center gap-2 text-xs font-medium ${
            interactive ? "text-brand" : "text-muted-foreground"
          }`}
        >
          <span
            aria-hidden="true"
            className={`size-2 rounded-full ${
              interactive ? "bg-emerald-500" : "bg-muted-foreground"
            }`}
          />

          {interactive ? "Interactive" : "Planned"}
        </span>
      </div>

      <div className="space-y-3">
        <p className="portfolio-label">{experiment.category}</p>

        <h3 className="text-xl font-semibold tracking-tight">{experiment.title}</h3>

        <p className="text-sm leading-relaxed text-muted-foreground">{experiment.description}</p>
      </div>

      <ul aria-label="Experiment technologies" className="flex flex-wrap gap-2">
        {experiment.technologies.map((technology) => (
          <li key={technology} className="rounded-full border bg-muted px-3 py-1 text-xs">
            {technology}
          </li>
        ))}
      </ul>

      <div className="mt-auto border-t pt-4">
        {interactive && experiment.href ? (
          <Link
            href={experiment.href}
            aria-label={`Explore experiment: ${experiment.title}`}
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
          >
            Explore experiment
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        ) : (
          <p className="py-3 text-sm text-muted-foreground">Planned for future development</p>
        )}
      </div>
    </article>
  );
}
