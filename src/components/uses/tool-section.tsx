import type { LucideIcon } from "lucide-react";

import { Laptop, Code, Layers, Cloud, Wrench, FlaskConical } from "lucide-react";

import type { ToolCategory } from "@/lib/config/uses";

const categoryIcons: Record<string, LucideIcon> = {
  environment: Laptop,
  languages: Code,
  web: Layers,
  infrastructure: Cloud,
  engineering: Wrench,
  experimentation: FlaskConical,
};

type ToolSectionProps = {
  category: ToolCategory;
};

export function ToolSection({ category }: ToolSectionProps) {
  const Icon = categoryIcons[category.id] ?? Wrench;

  return (
    <section aria-labelledby={`uses-${category.id}`} className="space-y-6 border-t pt-10">
      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border bg-card">
          <Icon className="size-6 text-brand" aria-hidden="true" />
        </div>

        <div className="space-y-2">
          <h2 id={`uses-${category.id}`} className="text-2xl font-semibold tracking-tight">
            {category.title}
          </h2>

          <p className="text-sm leading-relaxed text-muted-foreground">{category.description}</p>
        </div>
      </div>

      <dl className="divide-y rounded-xl border bg-card">
        {category.tools.map((tool) => (
          <div key={tool.name} className="grid gap-2 p-5 sm:grid-cols-[1fr_2fr] sm:gap-6">
            <dt className="font-medium">{tool.name}</dt>

            <dd className="text-sm leading-relaxed text-muted-foreground">{tool.description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
