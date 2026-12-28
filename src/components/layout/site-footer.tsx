import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { PageContainer } from "@/components/shared/page-container";
import { siteConfig } from "@/lib/config/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background text-foreground">
      <PageContainer className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium">Designed and built by {siteConfig.name}.</p>
          <p className="text-xs text-muted-foreground">Learning. Building. Becoming.</p>
        </div>
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-3 text-sm"
        >
          <a
            className="inline-flex items-center gap-1 hover:underline"
            href={siteConfig.socials.github}
          >
            GitHub <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
          <a
            className="inline-flex items-center gap-1 hover:underline"
            href={siteConfig.socials.linkedin}
          >
            LinkedIn <ArrowUpRight aria-hidden="true" className="size-3.5" />
          </a>
          <Link href="/contact" className="hover:underline">
            Contact
          </Link>
        </nav>
      </PageContainer>
    </footer>
  );
}
