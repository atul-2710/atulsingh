import type { LucideIcon } from "lucide-react";

import { ArrowUpRight, Code, BriefcaseBusiness, Mail, Globe } from "lucide-react";

import type { ContactChannel } from "@/lib/config/contact";

const channelIcons: Record<string, LucideIcon> = {
  github: Code,
  linkedin: BriefcaseBusiness,
  email: Mail,
};

type ContactCardProps = {
  channel: ContactChannel;
};

export function ContactCard({ channel }: ContactCardProps) {
  const Icon = channelIcons[channel.id] ?? Globe;

  const isEmail = channel.href.startsWith("mailto:");

  return (
    <article className="portfolio-card portfolio-card-interactive flex h-full flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex size-12 items-center justify-center rounded-lg border bg-muted">
          <Icon className="size-6 text-brand" aria-hidden="true" />
        </div>

        {!isEmail && <ArrowUpRight className="size-5 text-muted-foreground" aria-hidden="true" />}
      </div>

      <div className="space-y-3">
        <h3 className="text-xl font-semibold tracking-tight">{channel.title}</h3>

        <p className="break-words text-sm leading-relaxed text-muted-foreground">
          {channel.description}
        </p>
      </div>

      <div className="mt-auto border-t pt-4">
        <a
          href={channel.href}
          className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brand hover:underline"
        >
          {channel.action}

          <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}
