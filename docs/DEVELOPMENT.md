# Public Portfolio Development Guide

## Development Environment

- Runtime: Node.js 24 LTS
- Package manager: npm
- Framework: Next.js App Router
- Language: TypeScript
- Editor: Visual Studio Code
- Styling: Tailwind CSS
- Component library: shadcn/ui with Radix
- Icons: Lucide React
- Animation: Motion
- Appearance management: next-themes

## Local Development

Install dependencies:

    npm ci

Start the development server:

    npm run dev

Local URL:

http://localhost:3001

## Code Quality

ESLint is used for code quality and correctness.

Prettier is used for consistent formatting.

TypeScript is used for static type checking.

Before submitting a pull request, run:

    npm run format
    npm run check
    npm run build

## Naming Conventions

- Components: kebab-case filenames.
- React components: PascalCase.
- Functions and variables: camelCase.
- Constants: UPPER_SNAKE_CASE where appropriate.
- React components containing JSX: .tsx.
- TypeScript utilities: .ts.
- Custom hooks: use-prefixed filenames and functions.

## Component Architecture

- app/: Routes, layouts and metadata.
- components/ui/: Reusable UI primitives.
- components/layout/: Shared navigation and layout.
- components/home/: Homepage-specific components.
- components/effects/: Interactive visual effects.
- components/providers/: Application providers.
- components/shared/: Shared portfolio components.
- lib/: Utilities and application configuration.
- hooks/: Reusable client-side hooks.
- types/: Shared TypeScript definitions.
- data/: Static and approved public content.

Prefer Server Components unless browser APIs,
client state or interactive functionality are needed.

## Git Workflow

Production branch: main
Integration branch: develop

Branch conventions:

- feat/: New functionality.
- fix/: Bug fixes.
- chore/: Infrastructure and maintenance.
- docs/: Documentation.

All foundation pull requests target develop.

The existing production website on main must remain
unchanged until an approved production cutover.

## Commit Conventions

Examples:

    feat: implement portfolio homepage
    fix: improve mobile navigation
    chore: configure development environment
    docs: update architecture documentation
    refactor: simplify animation components

## Security

- Never commit private credentials.
- Never expose privileged Supabase keys.
- Keep public and private data access isolated.
- Review dependencies before introducing them.
- Preserve environment variable exclusions.

## Legacy Landing Page

The original landing page is preserved at:

legacy/index.html

The legacy-landing-v1 Git tag identifies
the original production baseline.

The legacy directory is excluded from automated
formatting and linting.

The archived HTML must remain unchanged until
it has served as the reference for React migration.
