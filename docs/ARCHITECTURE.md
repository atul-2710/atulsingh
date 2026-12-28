# Public Portfolio Architecture

## 1. Overview

The public portfolio is an independently deployed
Next.js application within the ATUL Ecosystem.

It shares selected backend infrastructure with
the private ATUL/OS workspace.

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Framework | Next.js App Router |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Components | shadcn/ui |
| Icons | Lucide React |
| Animation | Motion |
| Themes | next-themes |
| Database | Supabase PostgreSQL |
| Runtime | Node.js 24 LTS |
| Package Manager | npm |
| Hosting Target | Vercel |
| CI | GitHub Actions |
| Version Control | GitHub |

## 3. Application Boundaries

### Public Portfolio

- Repository: atulsingh
- Domain: atulsingh.xyz
- Audience: Public visitors
- Responsibility: Display published information
- Database access: Restricted public read access

### Private Workspace

- Repository: atul-os
- Domain: os.atulsingh.xyz
- Audience: Authorized owner
- Responsibility: Personal workspace and content management
- Database access: Owner-only authorization

## 4. Rendering Strategy

Prefer React Server Components for content rendering.

Use Client Components only when required for:

- Interactive animations
- Theme switching
- Mobile navigation
- Live time and weather
- Canvas-based particle effects
- Browser device APIs
- Other interactive functionality

Static rendering and revalidation strategies
will be selected according to each route's
content and freshness requirements.

## 5. Route Architecture

| Route | Responsibility |
|---|---|
| / | Homepage |
| /about | Personal introduction |
| /work | Project collection |
| /work/[slug] | Project case study |
| /insights | Article collection |
| /insights/[slug] | Article details |
| /now | Current activities |
| /lab | Experiments |
| /uses | Tools and setup |
| /contact | Contact information |

Listening and reading activity may initially
appear as homepage or Now page widgets.

## 6. Proposed Directory Structure

src/
  app/
    layout.tsx
    page.tsx
    globals.css
    about/
    work/
    insights/
    now/
    lab/
    uses/
    contact/
  components/
    ui/
    layout/
    home/
    shared/
    effects/
    providers/
  lib/
    supabase/
    config/
    utils.ts
  types/
  hooks/
  data/

public/
docs/

This structure is proposed and will evolve
as features are implemented.

## 7. Shared Backend Architecture

Supabase provides shared infrastructure for
public portfolio content and private workspace data.

Private data includes:

- Owner registry
- Workspace settings
- Personal notes
- Journal entries
- Private drafts
- Academic records
- Personal activity history

Public data may include:

- Published projects
- Published articles
- Approved profile content
- Approved listening activity
- Approved reading activity

Dedicated publication tables will contain
only information approved for public display.

The public portfolio must not query private
owner_registry or user_settings records.

## 8. Database Security

The portfolio will use restricted public
credentials and database access policies.

The Supabase secret key and service-role key
must not be used by public-facing clients.

Public read policies must be explicitly defined.

Public visitors must not receive permission
to insert, update or delete portfolio content.

Shared database migrations remain centrally
managed through the atul-os repository.

## 9. Content Publication Lifecycle

Draft -> Preview -> Published -> Archived

Draft and preview content is owner-only.

Published content may be publicly accessible.

Archived content must be removed from public access.

ATUL/OS will eventually provide the content
management and publication interface.

## 10. Visual Architecture

The design will retain the visual identity
of the existing interactive landing page.

Core principles:

- Atmospheric blue gradients
- Schibsted Grotesk typography
- Restrained cinematic motion
- Subtle particle effects
- Clean editorial layouts
- Strong visual hierarchy
- Responsive composition
- Accessible light and dark appearances

Interactive effects must remain isolated from
essential navigation and content functionality.

## 11. External Integrations

Planned integrations:

- Supabase for published content
- Last.fm for approved listening activity
- Open-Meteo for optional weather information
- GitHub for approved project information

Each integration must include appropriate
error handling and graceful fallbacks.

Privileged API credentials must remain server-side.

## 12. Deployment Architecture

The existing production website remains on main.

The new portfolio is developed on develop
through individual feature branches.

Preview deployments must be isolated from
the existing production domain.

Production migration occurs only after
validation and explicit release approval.

## 13. Architecture Status

This document defines the planned architecture.

The existing implementation consists of
a static interactive landing page.

Next.js initialization is tracked under Issue #2.

## Next.js Initialization

The public portfolio application is initialized
using Next.js App Router and TypeScript.

### Configuration

- Tailwind CSS
- ESLint
- npm package manager
- Node.js 24 LTS
- src directory architecture
- @/* import alias

### Local Development

Public portfolio: http://localhost:3001
Private ATUL/OS: http://localhost:3000

### Legacy Landing Page

The original interactive landing page is retained
at legacy/index.html.

The original production baseline is preserved
through the legacy-landing-v1 Git tag.

The legacy implementation will serve as the
reference for the React migration in Issue #5.

### Deployment Status

The Next.js application remains under development.

The existing main branch and production website
must remain unchanged until the approved cutover.

## Interactive Landing Page Migration

The original static landing page has been migrated
to React and TypeScript.

### Components

- LandingHero: Server-rendered homepage content.
- LandingAtmosphere: Client-side visual layers.
- LandingInfo: Clock and campus weather display.

### Hooks

- useParticleField: Canvas animation, pointer
  interaction, device orientation and lifecycle
  management.
- useCampusWeather: Weather retrieval, refresh,
  validation and request cancellation.

### Styling

Landing-specific styles are scoped through
landing.module.css.

Global design system tokens remain independent.

### Resilience

- Reduced-motion support.
- Animation pausing when the tab is hidden.
- Device orientation permission handling.
- Animation and event listener cleanup.
- Weather failure handling.
- Hydration-safe clock.
- Responsive and safe-area-aware layout.

### Legacy Preservation

The original HTML remains at legacy/index.html.

The design system showcase is available at
/design-system during development.

## Shared Portfolio Layout

Public portfolio routes are organized under
src/app/(portfolio).

The route group does not affect public URLs.

### Shared Components

- SiteHeader: Responsive navigation and appearance.
- SiteFooter: Social links and portfolio attribution.
- PortfolioPage: Reusable secondary page structure.
- PageContainer: Consistent content widths and spacing.

### Site Configuration

Navigation and social links are centralized in
src/lib/config/site.ts.

### Accessibility

- Skip-to-content link.
- Semantic header, main, navigation and footer.
- Active navigation indicators.
- Keyboard-operable mobile disclosure menu.
- Visible focus indicators.

### Route Status

The interactive homepage is implemented.

About, Work, Insights, Now, Lab and Uses are
foundation placeholders.

Contact includes functional professional links.

Full secondary page content is planned for v0.2.

The design-system showcase remains outside the
portfolio route group.
