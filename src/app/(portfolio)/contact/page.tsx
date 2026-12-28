import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { PortfolioPage } from "@/components/shared/portfolio-page";
import { siteConfig } from "@/lib/config/site";

export const metadata: Metadata = {
  title: "Contact | Atul Singh",
  description: "Connect with Atul Singh on GitHub and LinkedIn.",
};

export default function ContactPage() {
  return (
    <PortfolioPage title="Contact" description="Connect with me through my professional profiles.">
      <div className="grid max-w-2xl gap-4 sm:grid-cols-2">
        {[
          { label: "GitHub", href: siteConfig.socials.github, description: "Code and projects" },
          {
            label: "LinkedIn",
            href: siteConfig.socials.linkedin,
            description: "Professional connections",
          },
        ].map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="rounded-xl border bg-card p-5 text-card-foreground hover:border-ring"
          >
            <span className="flex items-center justify-between gap-3 text-lg font-semibold">
              {item.label} <ArrowUpRight className="size-4" aria-hidden="true" />
            </span>
            <span className="mt-2 block text-sm text-muted-foreground">{item.description}</span>
          </a>
        ))}
      </div>
    </PortfolioPage>
  );
}
