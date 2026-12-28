import { Suspense } from "react";
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Activity,
  FlaskConical,
  Laptop,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";

import { PageContainer } from "@/components/shared/page-container";
import { PublicationList } from "@/components/shared/publication-list";

import { publicProfile } from "@/lib/config/profile";
import { siteConfig } from "@/lib/config/site";
import { getPublications } from "@/lib/data/publications";

const exploreLinks = [
  {
    title: "Insights",
    description: "Technical writing, ideas and lessons from my engineering journey.",
    href: "/insights",
    icon: BookOpen,
  },
  {
    title: "Now",
    description: "A snapshot of what I am learning, building and exploring.",
    href: "/now",
    icon: Activity,
  },
  {
    title: "Lab",
    description: "Experiments, prototypes and ideas beyond conventional projects.",
    href: "/lab",
    icon: FlaskConical,
  },
  {
    title: "Uses",
    description: "The hardware, software and tools behind my development workflow.",
    href: "/uses",
    icon: Laptop,
  },
] as const;

async function SelectedWork() {
  const result = await getPublications("project");

  const preview =
    result.status === "success"
      ? {
          status: "success" as const,
          items: result.items.slice(0, 3),
        }
      : result;

  return (
    <PublicationList
      result={preview}
      emptyMessage="Project case studies will appear here as they are published."
    />
  );
}

export function HomeSections() {
  return (
    <PageContainer className="divide-y divide-border">
      {/* About preview */}

      <section aria-labelledby="home-about" className="portfolio-section space-y-6">
        <p className="portfolio-label">01 / A little about me</p>

        <h2 id="home-about" className="portfolio-heading">
          Curiosity into creation.
        </h2>

        <p className="portfolio-copy text-lg">{publicProfile.introduction}</p>

        <p className="portfolio-copy">{publicProfile.biography[1]}</p>

        <ul className="flex flex-wrap gap-2">
          {publicProfile.interests.map((interest) => (
            <li key={interest} className="rounded-full border bg-card px-4 py-2 text-sm">
              {interest}
            </li>
          ))}
        </ul>

        <Link
          href="/about"
          className="inline-flex min-h-11 items-center gap-2 font-medium text-brand hover:underline"
        >
          More about me
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </section>

      {/* Selected work */}

      <section aria-labelledby="home-work" className="portfolio-section space-y-6">
        <p className="portfolio-label">02 / Selected work</p>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="home-work" className="portfolio-heading">
            Ideas made real.
          </h2>

          <Link
            href="/work"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
          >
            All projects
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <p className="portfolio-copy">
          A collection of engineering projects, experiments and practical solutions built through
          continuous learning.
        </p>

        <Suspense
          fallback={
            <div
              role="status"
              className="min-h-40 rounded-xl border bg-card p-6 text-sm text-muted-foreground"
            >
              Loading published projects...
            </div>
          }
        >
          <SelectedWork />
        </Suspense>
      </section>

      {/* Explore other modules */}

      <section aria-labelledby="home-explore" className="portfolio-section space-y-6">
        <p className="portfolio-label">03 / Explore</p>

        <h2 id="home-explore" className="portfolio-heading">
          Beyond the code.
        </h2>

        <p className="portfolio-copy">
          More than a collection of projects — a living record of learning, experimentation and
          personal growth.
        </p>

        <div className="grid gap-4 sm:grid-cols-2">
          {exploreLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex h-full flex-col gap-4 rounded-xl border bg-card p-6 hover:border-brand"
              >
                <div className="flex items-center justify-between">
                  <Icon className="size-6 text-brand" aria-hidden="true" />

                  <ArrowUpRight className="size-5 text-muted-foreground" aria-hidden="true" />
                </div>

                <h3 className="text-xl font-semibold">{item.title}</h3>

                <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Contact */}

      <section aria-labelledby="home-contact" className="portfolio-section space-y-6">
        <p className="portfolio-label">04 / Connect</p>

        <h2 id="home-contact" className="portfolio-heading">
          Let&apos;s build something great.
        </h2>

        <p className="portfolio-copy">
          Always open to connecting with fellow builders, mentors, developers and technology
          enthusiasts.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border bg-card px-4 py-3 text-sm font-medium hover:border-brand"
          >
            <Code2 className="size-5" aria-hidden="true" />
            GitHub
          </a>

          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border bg-card px-4 py-3 text-sm font-medium hover:border-brand"
          >
            <BriefcaseBusiness className="size-5" aria-hidden="true" />
            LinkedIn
          </a>

          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Get in touch
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </PageContainer>
  );
}
