# Atul Singh

My personal portfolio site. A full portfolio is in progress. For now, the site is a
single-page placeholder.

Built with plain HTML, CSS and JavaScript, with no build step.

**Find me:** [GitHub](https://github.com/atul-2710) · [LinkedIn](https://www.linkedin.com/in/atul-singh2710)

## ATUL Ecosystem

This repository contains the public-facing
personal portfolio of Atul Singh.

| Application | Domain |
|---|---|
| Public Portfolio | https://atulsingh.xyz |
| Private Workspace | https://os.atulsingh.xyz |

## Project Status

Current milestone: v0.1.0 - Foundation

The public portfolio is part of the ATUL Ecosystem,
alongside the private ATUL/OS workspace.

The foundation establishes a scalable architecture,
interactive user interface, secure publication data
integration and automated deployment workflow.

The new portfolio is currently in preview development.

The existing production website remains unchanged
until the approved public identity launch.

## Technology Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Motion
- Supabase
- GitHub Actions
- Vercel

## Local Development

Prerequisites:

- Node.js 24
- npm

Installation:

    nvm use
    npm ci

Copy .env.example to .env.local and configure
the public-safe Supabase credentials.

Run locally:

    npm run dev

Local URL: http://localhost:3001

## Quality Checks

    npm run check
    npm run build
    npm run test:smoke

## Releases

- [Changelog](CHANGELOG.md)
- [Release Readiness](docs/RELEASE_READINESS.md)

## Development Status

The existing interactive landing page is live.

The next-generation portfolio is being developed
on the develop branch using Next.js and TypeScript.

The production website will remain unchanged
until the replacement is ready.

## Documentation

- [Requirements](docs/SRS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Deployment Strategy](docs/DEPLOYMENT.md)
- [Development Guide](docs/DEVELOPMENT.md)
- [Design System](docs/DESIGN_SYSTEM.md)
- [Data Integration](docs/DATA_INTEGRATION.md)
- [SEO and Metadata](docs/SEO.md)
- [Accessibility](docs/ACCESSIBILITY.md)
- [Performance](docs/PERFORMANCE.md)
- [Public Content Strategy](docs/PUBLIC_CONTENT.md)
- [Lab Architecture](docs/LAB.md)
- [v0.2 Release Readiness](docs/V02_RELEASE_READINESS.md)
## Development Workflow

All foundation development takes place through
feature branches targeting develop.

Production migration requires explicit approval.

## Local Development

Requirements:

- Node.js 24 LTS
- npm
- Git

Install dependencies:

    npm ci

Start the development server:

    npm run dev

Open http://localhost:3001.

The original interactive landing page is preserved
in legacy/index.html on the development branch.
