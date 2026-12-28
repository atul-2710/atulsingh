import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArrowLeft, ArrowUpRight, Code2, ExternalLink } from "lucide-react";

import { PortfolioPage } from "@/components/shared/portfolio-page";
import { MarkdownContent } from "@/components/content/markdown-content";

import { getPublicationBySlug } from "@/lib/data/publications";
import { getPageMetadata } from "@/lib/config/seo";
import { siteConfig } from "@/lib/config/site";

export const dynamic = "force-dynamic";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

const getProject = cache((slug: string) => getPublicationBySlug("project", slug));

function safeHttpsUrl(value: string | null): string | null {
  if (!value) return null;

  try {
    const url = new URL(value);

    if (url.protocol !== "https:" || url.username || url.password) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const result = await getProject(slug);

  if (result.status !== "success") {
    return {
      title: result.status === "not-found" ? "Project not found" : "Project unavailable",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const project = result.item;

  const canonical = new URL(`/work/${project.slug}`, siteConfig.url).href;

  const base = getPageMetadata("/work");

  return {
    ...base,

    title: project.title,
    description: project.summary,

    alternates: {
      canonical,
    },

    robots: {
      index: false,
      follow: false,
    },

    openGraph: {
      ...base.openGraph,
      title: `${project.title} | Atul Singh`,
      description: project.summary,
      url: canonical,
    },

    twitter: {
      ...base.twitter,
      title: `${project.title} | Atul Singh`,
      description: project.summary,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;

  const result = await getProject(slug);

  if (result.status === "not-found") {
    notFound();
  }

  if (result.status === "unavailable") {
    return (
      <PortfolioPage
        title="Project temporarily unavailable"
        description="The case study could not be retrieved. Please check back later."
      >
        <Link
          href="/work"
          className="inline-flex min-h-11 items-center gap-2 text-brand hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to work
        </Link>
      </PortfolioPage>
    );
  }

  const project = result.item;

  const repository = safeHttpsUrl(project.repository_url);

  const demo = safeHttpsUrl(project.demo_url);

  const technologies = Array.from(new Set(project.tech_stack));

  const tags = Array.from(new Set(project.tags));

  return (
    <PortfolioPage title={project.title} description={project.summary}>
      <article className="min-w-0 space-y-10">
        <Link
          href="/work"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          All projects
        </Link>

        <div className="space-y-6 border-b pb-8">
          <p className="portfolio-label">Engineering case study</p>

          <time dateTime={project.published_at} className="font-mono text-xs text-muted-foreground">
            Published{" "}
            {new Intl.DateTimeFormat("en-IN", {
              dateStyle: "long",
              timeZone: "Asia/Kolkata",
            }).format(new Date(project.published_at))}
          </time>

          {technologies.length > 0 && (
            <div className="space-y-3">
              <h2 className="text-sm font-semibold">Technology stack</h2>

              <ul className="flex flex-wrap gap-2">
                {technologies.map((technology) => (
                  <li key={technology} className="rounded-full border bg-card px-3 py-1.5 text-sm">
                    {technology}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tags.length > 0 && (
            <ul aria-label="Project topics" className="flex flex-wrap gap-3">
              {tags.map((tag) => (
                <li key={tag} className="text-xs text-muted-foreground">
                  #{tag}
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-wrap gap-3">
            {repository && (
              <a
                href={repository}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg border bg-card px-4 py-2 text-sm font-medium hover:border-brand"
              >
                <Code2 className="size-4" aria-hidden="true" />
                Source code
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            )}

            {demo && (
              <a
                href={demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
              >
                Live demo
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <MarkdownContent content={project.body_markdown} />

        <div className="border-t pt-6">
          <Link
            href="/work"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Explore other projects
          </Link>
        </div>
      </article>
    </PortfolioPage>
  );
}
