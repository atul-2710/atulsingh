import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeft, CalendarDays, Clock } from "lucide-react";

import { PortfolioPage } from "@/components/shared/portfolio-page";
import { MarkdownContent } from "@/components/content/markdown-content";

import { getPublicationBySlug } from "@/lib/data/publications";
import { getPageMetadata } from "@/lib/config/seo";
import { siteConfig } from "@/lib/config/site";
import { publicProfile } from "@/lib/config/profile";

import { formatPublicationDate, getReadingTime } from "@/lib/content/reading";

export const dynamic = "force-dynamic";

type ArticlePageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const getArticle = cache((slug: string) => getPublicationBySlug("article", slug));

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await getArticle(slug);

  if (result.status !== "success") {
    return {
      title: result.status === "not-found" ? "Article not found" : "Article unavailable",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const article = result.item;

  const canonical = new URL(`/insights/${article.slug}`, siteConfig.url).href;

  const base = getPageMetadata("/insights");

  return {
    ...base,
    title: article.title,
    description: article.summary,

    authors: [
      {
        name: publicProfile.name,
        url: siteConfig.url,
      },
    ],

    alternates: {
      canonical,
    },

    robots: {
      index: false,
      follow: false,
    },

    openGraph: {
      ...base.openGraph,
      type: "article",
      title: `${article.title} | ${publicProfile.name}`,
      description: article.summary,
      url: canonical,
      publishedTime: article.published_at,
      authors: [siteConfig.url],
      tags: article.tags,
    },

    twitter: {
      ...base.twitter,
      title: `${article.title} | ${publicProfile.name}`,
      description: article.summary,
    },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const result = await getArticle(slug);

  if (result.status === "not-found") {
    notFound();
  }

  if (result.status === "unavailable") {
    return (
      <PortfolioPage
        title="Article temporarily unavailable"
        description="The article could not be retrieved. Please check back later."
      >
        <Link
          href="/insights"
          className="inline-flex min-h-11 items-center gap-2 text-brand hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to insights
        </Link>
      </PortfolioPage>
    );
  }

  const article = result.item;

  const readingTime = getReadingTime(article.body_markdown);

  const tags = Array.from(new Set(article.tags));

  const canonical = new URL(`/insights/${article.slug}`, siteConfig.url).href;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",

    headline: article.title,
    description: article.summary,
    datePublished: article.published_at,

    author: {
      "@type": "Person",
      "@id": `${siteConfig.url}/#person`,
      name: publicProfile.name,
      url: siteConfig.url,
    },

    mainEntityOfPage: canonical,
    url: canonical,
    keywords: tags,
    inLanguage: "en",
  };

  return (
    <PortfolioPage title={article.title} description={article.summary}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <article className="min-w-0 space-y-10">
        <Link
          href="/insights"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All articles
        </Link>

        <header className="space-y-6 border-b pb-8">
          <p className="portfolio-label">The engineering journal</p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted-foreground">
            <Link href="/about" className="font-medium text-foreground hover:text-brand">
              {publicProfile.name}
            </Link>

            <span className="inline-flex items-center gap-2">
              <CalendarDays className="size-4" aria-hidden="true" />

              <time dateTime={article.published_at}>
                {formatPublicationDate(article.published_at)}
              </time>
            </span>

            <span className="inline-flex items-center gap-2">
              <Clock className="size-4" aria-hidden="true" />
              {readingTime} min read
            </span>
          </div>

          {tags.length > 0 && (
            <ul aria-label="Article topics" className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li key={tag} className="rounded-full border bg-card px-3 py-1.5 text-xs">
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </header>

        <MarkdownContent content={article.body_markdown} />

        <footer className="max-w-3xl space-y-5 border-t pt-8">
          <p className="portfolio-label">About the author</p>

          <h2 className="text-xl font-semibold">{publicProfile.name}</h2>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {publicProfile.introduction}
          </p>

          <Link
            href="/about"
            className="inline-flex min-h-11 items-center text-sm font-medium text-brand hover:underline"
          >
            More about me
          </Link>
        </footer>

        <div className="border-t pt-6">
          <Link
            href="/insights"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Explore other articles
          </Link>
        </div>
      </article>
    </PortfolioPage>
  );
}
