# Public Portfolio Data Integration

## Overview

The public portfolio shares the Supabase backend
with ATUL/OS.

All database migrations are managed through
the private atul-os repository.

## Public Data

Table: public.portfolio_publications

Supported content types:

- project
- article

Only explicitly published records with an
effective publication date are publicly readable.

## Authorization

The portfolio uses an anonymous Supabase client.

The anon and authenticated roles have SELECT
access subject to Row Level Security.

Public clients cannot insert, update or delete
publication records.

Private owner_registry and user_settings records
remain inaccessible to anonymous visitors.

## Environment Variables

SUPABASE_URL
SUPABASE_PUBLISHABLE_KEY

Real values are configured in .env.local.

Service-role credentials and owner authentication
configuration must not be used by the portfolio.

## Application Architecture

- public-client.ts: Anonymous server-side client.
- publications.ts: Public publication data access.
- publication-list.tsx: Publication presentation.

## Rendering

Work and Insights use dynamic server rendering.

The remaining foundation routes remain static.

Queries select explicit fields, limit results
and enforce request timeouts.

## Failure Handling

Missing configuration or backend errors result
in a generic content-unavailable state.

An empty publication collection is represented
separately from a service failure.

Raw database errors and credentials are not
displayed to visitors.

## Future Development

- Dedicated private drafts.
- Owner-authorized publication management.
- ATUL/OS Portfolio Studio.
- Project and article detail pages.
- Generated database types.
- Content caching and revalidation.

These capabilities are outside the foundation scope.
