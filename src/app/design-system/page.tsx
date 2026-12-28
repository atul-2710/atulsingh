import { ArrowUpRight, Code2, Palette } from "lucide-react";

import { PageContainer } from "@/components/shared/page-container";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Design System",
  description: "Portfolio development component showcase.",
  robots: {
    index: false,
    follow: false,
  },
};

const colours = [
  { name: "Midnight", hex: "#020b1d", className: "bg-midnight" },
  { name: "Deep Ocean", hex: "#0a1c3a", className: "bg-deep-ocean" },
  { name: "Atmosphere", hex: "#4b7aab", className: "bg-atmosphere" },
  { name: "Glacier", hex: "#a3cbeb", className: "bg-glacier" },
  { name: "Electric Ice", hex: "#7ff0ff", className: "bg-electric-ice" },
  { name: "Ice White", hex: "#f4fbff", className: "bg-ice-white" },
];

export default function Home() {
  return (
    <main className="min-h-screen">
      <PageContainer className="space-y-16 py-8 sm:py-12">
        <header className="flex items-center justify-between gap-4">
          <div>
            <p className="text-lg font-semibold">AS.</p>
            <p className="text-xs text-muted-foreground">ATUL Ecosystem</p>
          </div>

          <ThemeSwitcher />
        </header>

        <section className="space-y-6 py-8 sm:py-16">
          <Badge variant="outline">Design System / v0.1</Badge>

          <p className="portfolio-label">Engineering · Technology · Curiosity</p>

          <h1 className="text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
            Atul Singh<span className="text-brand">.</span>
          </h1>

          <h2 className="text-2xl font-medium tracking-tight text-muted-foreground sm:text-3xl">
            Learning. Building. Becoming.
          </h2>

          <p className="portfolio-copy">
            A personal digital space for engineering, technology, ideas and continuous learning.
          </p>

          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <a href="https://github.com/atul-2710">
                GitHub
                <ArrowUpRight className="size-4" />
              </a>
            </Button>

            <Button variant="outline" asChild>
              <a href="#components">View components</a>
            </Button>
          </div>
        </section>

        <Separator />

        <section className="space-y-6">
          <p className="portfolio-label">01 / Brand identity</p>

          <h2 className="portfolio-heading">Signature colours</h2>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {colours.map((colour) => (
              <div key={colour.hex} className="space-y-2">
                <div className={`h-24 rounded-lg border border-border ${colour.className}`} />

                <p className="text-sm font-medium">{colour.name}</p>

                <p className="font-mono text-xs text-muted-foreground">{colour.hex}</p>
              </div>
            ))}
          </div>
        </section>

        <Separator />

        <section className="space-y-6">
          <p className="portfolio-label">02 / Typography</p>

          <h2 className="portfolio-heading">Built for readability.</h2>

          <div className="space-y-4">
            <p className="text-5xl font-bold tracking-tight">Schibsted Grotesk</p>

            <p className="text-2xl font-medium">The art of continuous learning.</p>

            <p className="portfolio-copy">
              Thoughtful design should communicate clearly. Typography, spacing and hierarchy help
              visitors focus on the content rather than the interface.
            </p>

            <div className="rounded-lg border bg-muted p-4">
              <p className="font-mono text-sm">const future = build();</p>
            </div>
          </div>
        </section>

        <Separator />

        <section id="components" className="space-y-6">
          <p className="portfolio-label">03 / Interface components</p>

          <h2 className="portfolio-heading">Reusable by design.</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardContent className="space-y-4 p-6">
                <Code2 className="size-6 text-brand" />

                <h3 className="text-xl font-semibold">Project card</h3>

                <p className="text-sm text-muted-foreground">
                  A reusable surface for technical projects, articles and experiments.
                </p>

                <div className="flex flex-wrap gap-2">
                  <Badge>TypeScript</Badge>
                  <Badge variant="secondary">Next.js</Badge>
                  <Badge variant="outline">Open source</Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-4 p-6">
                <Palette className="size-6 text-brand" />

                <h3 className="text-xl font-semibold">Interface elements</h3>

                <Input aria-label="Example search field" placeholder="Search articles..." />

                <div className="flex flex-wrap gap-2">
                  <Button type="button">Primary</Button>
                  <Button type="button" variant="secondary">
                    Secondary
                  </Button>
                  <Button type="button" variant="ghost">
                    Ghost
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-4 p-6">
                <h3 className="font-semibold">Status colours</h3>

                <p className="text-sm text-success">Success — operation completed</p>

                <p className="text-sm text-warning">Warning — review required</p>

                <p className="text-sm text-destructive">Error — operation failed</p>

                <p className="text-sm text-info">Information — update available</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-4 p-6">
                <h3 className="font-semibold">Loading states</h3>

                <Skeleton className="h-12 w-12 rounded-full" />

                <Skeleton className="h-4 w-3/4" />

                <Skeleton className="h-4 w-1/2" />
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="atmospheric-gradient rounded-2xl p-8 sm:p-16">
          <p className="font-mono text-xs tracking-widest text-electric-ice">
            04 / ATMOSPHERIC IDENTITY
          </p>

          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-5xl">
            Something meaningful is taking shape.
          </h2>

          <p className="mt-4 max-w-lg text-glacier">
            The visual foundation for a living digital identity.
          </p>
        </section>

        <footer className="border-t border-border pt-6">
          <p className="text-sm text-muted-foreground">Designed and built by Atul Singh.</p>

          <p className="mt-2 font-mono text-xs text-muted-foreground">
            Public Portfolio · Foundation Development
          </p>
        </footer>
      </PageContainer>
    </main>
  );
}
