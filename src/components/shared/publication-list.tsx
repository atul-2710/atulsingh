import type { PublicationResult } from "@/lib/data/publications";

type PublicationListProps = {
  result: PublicationResult;
  emptyMessage: string;
};

export function PublicationList({ result, emptyMessage }: PublicationListProps) {
  if (result.status === "unavailable") {
    return (
      <section className="rounded-xl border bg-card p-6">
        <h2 className="text-lg font-semibold">Content temporarily unavailable</h2>

        <p className="mt-2 text-sm text-muted-foreground">Please check back later.</p>
      </section>
    );
  }

  if (result.items.length === 0) {
    return (
      <section className="rounded-xl border bg-card p-6">
        <h2 className="text-lg font-semibold">Coming soon</h2>

        <p className="mt-2 text-sm text-muted-foreground">{emptyMessage}</p>
      </section>
    );
  }

  return (
    <section aria-label="Published content" className="grid gap-4 sm:grid-cols-2">
      {result.items.map((item) => (
        <article key={item.id} className="space-y-3 rounded-xl border bg-card p-6">
          <time dateTime={item.published_at} className="font-mono text-xs text-muted-foreground">
            {new Intl.DateTimeFormat("en-IN", {
              dateStyle: "medium",
              timeZone: "Asia/Kolkata",
            }).format(new Date(item.published_at))}
          </time>

          <h2 className="text-xl font-semibold">{item.title}</h2>

          <p className="leading-relaxed text-muted-foreground">{item.summary}</p>
        </article>
      ))}
    </section>
  );
}
