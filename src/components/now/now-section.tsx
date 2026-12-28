import type { LucideIcon } from "lucide-react";

import { Code, GraduationCap, Compass, BookOpen, Activity } from "lucide-react";

import type { NowSection as NowSectionData } from "@/lib/config/now";

const sectionIcons: Record<string, LucideIcon> = {
  building: Code,
  learning: GraduationCap,
  exploring: Compass,
  writing: BookOpen,
};

type NowSectionProps = {
  section: NowSectionData;
};

export function NowSection({ section }: NowSectionProps) {
  const Icon = sectionIcons[section.id] ?? Activity;

  return (
    <section aria-labelledby={`now-${section.id}`} className="space-y-6 border-t py-10">
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border bg-card">
          <Icon className="size-6 text-brand" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h2 id={`now-${section.id}`} className="text-2xl font-semibold tracking-tight">
            {section.title}
          </h2>

          <p className="text-sm leading-relaxed text-muted-foreground">{section.description}</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {section.activities.map((activity) => (
          <article key={activity.title} className="space-y-3 rounded-xl border bg-card p-6">
            <h3 className="text-lg font-semibold">{activity.title}</h3>

            <p className="text-sm leading-relaxed text-muted-foreground">{activity.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
