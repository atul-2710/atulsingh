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

## Current Release

**v0.2.0 — Public Identity**

The public portfolio is the professional and
personal presentation layer of the ATUL Ecosystem.

Live website: https://atulsingh.xyz

The portfolio provides a central location for
engineering projects, technical writing,
experiments, personal information and professional
connections.

## Public Modules

| Module | Route |
| --- | --- |
| Home | / |
| About | /about |
| Work | /work |
| Insights | /insights |
| Now | /now |
| Lab | /lab |
| Uses | /uses |
| Contact | /contact |

## Development Commands

| Command | Purpose |
| --- | --- |
| npm run dev | Start development server |
| npm run lint | Run ESLint |
| npm run typecheck | Validate TypeScript |
| npm run format | Format source files |
| npm run check | Run quality checks |
| npm run test:lab | Run Lab regression tests |
| npm run build | Create production build |
| npm run test:smoke | Run HTTP smoke tests |
| npm run start | Start production server |
| npm run audit | Run Lighthouse audits |

## Deployment

The public portfolio is deployed through Vercel.

- Production branch: main
- Integration branch: develop
- Canonical domain: https://atulsingh.xyz
- Legacy rollback tag: legacy-landing-v1

The private ATUL/OS application is maintained
and released independently.

## Next Milestone

v0.3 — Content Integration

The next development phase introduces
owner-authorized portfolio content management
through ATUL/OS.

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
