import Link from "next/link";
import { ArrowUpRight, FolderCode, Star } from "lucide-react";

import type { ProjectCard as Project } from "@/types/publication";

export function ProjectCard({ project }: { project: Project }) {
  const technologies = Array.from(new Set(project.tech_stack));

  return (
    <article className="portfolio-card portfolio-card-interactive flex h-full flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex size-12 items-center justify-center rounded-lg border bg-muted">
          <FolderCode className="size-6 text-brand" aria-hidden="true" />
        </div>

        {project.is_featured && (
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand">
            <Star className="size-3.5" aria-hidden="true" />
            Featured
          </span>
        )}
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>

        <p className="text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
      </div>

      {technologies.length > 0 && (
        <ul aria-label="Project technologies" className="flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <li key={technology} className="rounded-full border bg-muted px-3 py-1 text-xs">
              {technology}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto border-t pt-3">
        <Link
          href={`/work/${project.slug}`}
          prefetch={false}
          aria-label={`Read case study: ${project.title}`}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
        >
          Read case study
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
