import Link from "next/link";
import { ArrowUpRight, CalendarDays } from "lucide-react";

import { formatPublicationDate } from "@/lib/content/reading";
import type { ArticleCard as Article } from "@/types/publication";

type ArticleCardProps = {
  article: Article;
};

export function ArticleCard({ article }: ArticleCardProps) {
  const tags = Array.from(new Set(article.tags));

  return (
    <article className="group space-y-4 border-b py-8 first:pt-0 last:border-b-0">
      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <CalendarDays className="size-3.5" aria-hidden="true" />

          <time dateTime={article.published_at}>{formatPublicationDate(article.published_at)}</time>
        </span>

        <span aria-hidden="true">/</span>

        <span>Article</span>
      </div>

      <h3 className="text-2xl font-semibold tracking-tight">
        <Link
          href={`/insights/${article.slug}`}
          prefetch={false}
          className="inline-flex items-start gap-3 hover:text-brand"
        >
          {article.title}

          <ArrowUpRight
            className="mt-1 size-5 shrink-0 text-muted-foreground group-hover:text-brand"
            aria-hidden="true"
          />
        </Link>
      </h3>

      <p className="max-w-3xl leading-relaxed text-muted-foreground">{article.summary}</p>

      {tags.length > 0 && (
        <ul aria-label="Article topics" className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="rounded-full border bg-card px-3 py-1 text-xs">
              {tag}
            </li>
          ))}
        </ul>
      )}

      <Link
        href={`/insights/${article.slug}`}
        prefetch={false}
        aria-label={`Read article: ${article.title}`}
        className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
      >
        Read article
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </Link>
    </article>
  );
}
