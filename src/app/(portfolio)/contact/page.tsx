import Link from "next/link";

import { ArrowUpRight, MessagesSquare } from "lucide-react";

import { PortfolioPage } from "@/components/shared/portfolio-page";
import { ContactCard } from "@/components/contact/contact-card";

import { contactContent, type ContactChannel } from "@/lib/config/contact";

import { getPageMetadata } from "@/lib/config/seo";

export const metadata = getPageMetadata("/contact");

export default function ContactPage() {
  const channels: ContactChannel[] = [...contactContent.channels];

  if (contactContent.email) {
    channels.push({
      id: "email",

      title: "Email",

      description: contactContent.email,

      action: "Send an email",

      href: `mailto:${contactContent.email}`,
    });
  }

  return (
    <PortfolioPage
      title="Contact"
      description="Connect with me to discuss technology, engineering, learning and collaborative opportunities."
    >
      <div className="space-y-12">
        <section aria-labelledby="contact-introduction" className="max-w-3xl space-y-5">
          <div className="flex items-center gap-3">
            <MessagesSquare className="size-5 text-brand" aria-hidden="true" />

            <p className="portfolio-label">Start a conversation</p>
          </div>

          <h2
            id="contact-introduction"
            className="text-3xl font-semibold tracking-tight sm:text-5xl"
          >
            Let&apos;s build something great.
          </h2>

          <p className="portfolio-copy text-lg">{contactContent.introduction}</p>
        </section>

        <section aria-labelledby="contact-channels" className="space-y-6 border-t pt-10">
          <h2 id="contact-channels" className="portfolio-heading">
            Find me online.
          </h2>

          <p className="portfolio-copy">
            These are the best channels to explore my work or get in touch.
          </p>

          <div className="grid gap-5 md:grid-cols-2">
            {channels.map((channel) => (
              <ContactCard key={channel.id} channel={channel} />
            ))}
          </div>
        </section>

        <section aria-labelledby="collaboration-interests" className="space-y-6 border-t pt-10">
          <h2 id="collaboration-interests" className="portfolio-heading">
            Things we can talk about.
          </h2>

          <p className="portfolio-copy">
            I am particularly interested in conversations and collaborations involving the following
            areas.
          </p>

          <ul className="flex flex-wrap gap-3">
            {contactContent.interests.map((interest) => (
              <li key={interest} className="rounded-full border bg-card px-4 py-2 text-sm">
                {interest}
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="get-to-know-me"
          className="space-y-5 rounded-2xl border bg-card p-6 sm:p-8"
        >
          <h2 id="get-to-know-me" className="text-2xl font-semibold tracking-tight">
            Before we connect.
          </h2>

          <p className="text-sm leading-relaxed text-muted-foreground">
            Get to know my background, explore my engineering projects or read about the things I am
            currently learning.
          </p>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/about"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:border-brand"
            >
              About me
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>

            <Link
              href="/work"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:border-brand"
            >
              My work
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>

            <Link
              href="/now"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium hover:border-brand"
            >
              What I am doing now
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <aside aria-label="Closing note" className="rounded-xl border bg-muted/40 p-6">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {contactContent.closingNote}
          </p>
        </aside>
      </div>
    </PortfolioPage>
  );
}
