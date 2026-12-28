# Public Portfolio SEO

## Overview

The public portfolio uses the Next.js Metadata API
for search engine metadata and social sharing.

## Central Configuration

Site identity and social links:

src/lib/config/site.ts

SEO configuration:

src/lib/config/seo.ts

## Page Metadata

Each portfolio route defines:

- Unique title
- Unique description
- Canonical URL
- Robots directives
- Open Graph metadata
- Twitter card metadata

## Brand Assets

- icon.svg: Primary browser icon
- apple-icon.tsx: Apple touch icon
- opengraph-image.tsx: Generated social image

Social image dimensions: 1200 x 630 pixels.

## Indexing Policy

Indexing is disabled by default.

Environment variable:

SITE_INDEXING_ENABLED=false

Indexing requires explicit activation in an approved
production environment.

Only routes included in indexablePaths are eligible
for indexing.

Preview deployments and the design system showcase
remain noindex.

Noindex is not a security or access-control mechanism.

## Sitemap

The sitemap is generated through src/app/sitemap.ts.

Only approved indexable routes are included.

The sitemap is not advertised before indexing
is enabled.

## Structured Data

The homepage includes Schema.org Person JSON-LD.

The markup contains public identity information
and verified social profile links.

## Production Launch Checklist

- Complete public page content.
- Review all canonical URLs.
- Validate social image generation.
- Review approved indexable routes.
- Verify deployment environment.
- Enable indexing explicitly.
- Verify robots directives and sitemap.
- Configure Google Search Console.
- Submit the production sitemap.

## Future Development

- Article structured data
- Project metadata
- Dynamic content sitemap
- Article-specific social images
- Search performance monitoring
## v0.2 Production Indexing Readiness

The public portfolio uses an explicit
environment-based indexing gate.

SITE_INDEXING_ENABLED must remain false
throughout preview development.

After approved production migration, the gate
may be enabled for production deployments.

Approved primary routes and the SVD experiment
are eligible for production indexing.

Published project and article details inherit
the indexing policy of their respective modules.

Missing or unavailable publication details
remain non-indexable.

The dynamic sitemap includes approved fixed
routes and published content.

Initial sitemap limits:

- 20 project case studies
- 50 technical articles

Publication pagination remains a future
improvement for larger archives.

Preview deployments return an empty sitemap.

The design system route remains non-indexable.

Production indexing is activated separately
during the production migration session.
