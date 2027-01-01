import Link from "next/link";
import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";

import { FooterActivity } from "@/components/layout/footer-activity";
import { PageContainer } from "@/components/shared/page-container";
import { siteConfig } from "@/lib/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t bg-background text-foreground">
      <PageContainer className="space-y-6 py-8 sm:py-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <Link
              href="/"
              aria-label={`${siteConfig.name} — Home`}
              className="inline-flex min-h-11 items-center text-2xl font-bold tracking-tight"
            >
              AS<span className="text-brand">.</span>
            </Link>

            <p className="text-sm font-medium">Learning. Building. Becoming.</p>

            <p className="text-xs text-muted-foreground">
              A personal space for engineering, curiosity and continuous growth.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
          >
            <a
              href={siteConfig.socials.github}
              className="inline-flex min-h-11 items-center gap-1 hover:text-brand hover:underline"
            >
              GitHub
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>

            <a
              href={siteConfig.socials.linkedin}
              className="inline-flex min-h-11 items-center gap-1 hover:text-brand hover:underline"
            >
              LinkedIn
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>

            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center hover:text-brand hover:underline"
            >
              Contact
            </Link>
          </nav>
        </div>

        <Suspense fallback={null}>
          <FooterActivity />
        </Suspense>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">
          <p className="text-xs text-muted-foreground">Designed and built by {siteConfig.name}.</p>

          <p className="font-mono text-xs text-muted-foreground">Part of the ATUL Ecosystem</p>
        </div>
      </PageContainer>
    </footer>
  );
}
