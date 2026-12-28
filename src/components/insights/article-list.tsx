import { ArticleCard } from "./article-card";

import type { ArticleCardResult } from "@/types/publication";

type ArticleListProps = {
  result: ArticleCardResult;
};

export function ArticleList({ result }: ArticleListProps) {
  if (result.status === "unavailable") {
    return (
      <div className="rounded-xl border bg-card p-6">
        <p className="font-semibold">Articles temporarily unavailable</p>

        <p className="mt-2 text-sm text-muted-foreground">
          The publication service could not be reached. Please check back later.
        </p>
      </div>
    );
  }

  if (result.items.length === 0) {
    return (
      <div className="rounded-xl border bg-card p-6">
        <p className="font-semibold">The journal is just getting started.</p>

        <p className="mt-2 text-sm text-muted-foreground">
          Technical articles and engineering reflections will appear here as they are published.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl">
      {result.items.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}
