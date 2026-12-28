import { PortfolioPage } from "@/components/shared/portfolio-page";
import { getPageMetadata } from "@/lib/config/seo";
import { publicProfile } from "@/lib/config/profile";

export const metadata = getPageMetadata("/about");

export default function AboutPage() {
  return (
    <PortfolioPage title="About" description={publicProfile.headline}>
      <div className="space-y-16">
        <section aria-labelledby="introduction" className="max-w-3xl space-y-5">
          <p className="portfolio-label">The person behind the code</p>

          <h2 id="introduction" className="text-3xl font-semibold tracking-tight sm:text-5xl">
            A curious mind.
            <span className="block text-brand">An engineer in the making.</span>
          </h2>

          <p className="text-lg leading-relaxed">{publicProfile.introduction}</p>

          {publicProfile.biography.map((paragraph) => (
            <p key={paragraph} className="leading-relaxed text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </section>

        <section aria-labelledby="education" className="space-y-5">
          <h2 id="education" className="portfolio-heading">
            Education
          </h2>

          {publicProfile.education.map((item) => (
            <article key={item.institution} className="space-y-2 rounded-xl border bg-card p-6">
              <p className="font-mono text-xs text-brand">{item.period}</p>

              <h3 className="text-xl font-semibold">{item.institution}</h3>

              <p className="text-muted-foreground">{item.qualification}</p>
            </article>
          ))}
        </section>

        <section aria-labelledby="experience" className="space-y-5">
          <h2 id="experience" className="portfolio-heading">
            Experience &amp; Leadership
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            {[...publicProfile.experience, ...publicProfile.leadership].map((item) => (
              <article key={item.organization} className="space-y-3 rounded-xl border bg-card p-6">
                <p className="portfolio-label">{item.role}</p>

                <h3 className="text-xl font-semibold">{item.organization}</h3>

                <p className="text-sm leading-relaxed text-muted-foreground">{item.context}</p>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="interests" className="space-y-5">
          <h2 id="interests" className="portfolio-heading">
            Things I&apos;m curious about
          </h2>

          <ul className="flex flex-wrap gap-3">
            {publicProfile.interests.map((interest) => (
              <li key={interest} className="rounded-full border bg-card px-4 py-2 text-sm">
                {interest}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="certifications" className="space-y-5">
          <h2 id="certifications" className="portfolio-heading">
            Certifications
          </h2>

          <p className="portfolio-copy">
            A collection of credentials earned through continuous learning and technical
            exploration.
          </p>

          <div className="grid gap-3 sm:grid-cols-2">
            {publicProfile.certifications.map((certification) => (
              <article key={certification} className="rounded-xl border bg-card p-5">
                <p className="portfolio-label mb-2">Credential</p>

                <h3 className="font-medium leading-relaxed">{certification}</h3>
              </article>
            ))}
          </div>
        </section>
        <blockquote className="border-l-2 border-brand py-3 pl-6">
          <p className="text-xl font-medium italic leading-relaxed sm:text-2xl">
            &ldquo;{publicProfile.philosophy}&rdquo;
          </p>
        </blockquote>
      </div>
    </PortfolioPage>
  );
}
