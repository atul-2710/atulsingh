import { Intro } from "@/components/effects/intro";
import { PageContainer } from "@/components/shared/page-container";
import { Spotlight } from "@/components/spotlight/spotlight";
import { LandingHero } from "@/components/home/landing-hero";
import { HomeSections } from "@/components/home/home-sections";

import { siteConfig } from "@/lib/config/site";
import { getPageMetadata } from "@/lib/config/seo";

export const metadata = getPageMetadata("/");

export const dynamic = "force-dynamic";

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteConfig.url}/#person`,
  name: siteConfig.name,
  url: siteConfig.url,
  sameAs: [siteConfig.socials.github, siteConfig.socials.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(person).replace(/</g, "\\u003c"),
        }}
      />

      <main id="main-content" tabIndex={-1}>
        <Intro />
        <LandingHero />
        <PageContainer className="pt-8 sm:pt-12">
          <Spotlight page="Home" />
        </PageContainer>
        <HomeSections />
      </main>
    </>
  );
}
