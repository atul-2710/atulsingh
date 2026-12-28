import { ProjectCard } from "./project-card";

import type { ProjectCardResult } from "@/types/publication";

export function ProjectGrid({
  result,
  emptyMessage = "Project case studies will appear here as they are published.",
}: {
  result: ProjectCardResult;
  emptyMessage?: string;
}) {
  if (result.status === "unavailable") {
    return (
      <div className="rounded-xl border bg-card p-6">
        <p className="font-semibold">Projects temporarily unavailable</p>

        <p className="mt-2 text-sm text-muted-foreground">Please check back later.</p>
      </div>
    );
  }

  if (result.items.length === 0) {
    return (
      <div className="rounded-xl border bg-card p-6">
        <p className="font-semibold">Coming soon</p>

        <p className="mt-2 text-sm text-muted-foreground">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {result.items.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}
