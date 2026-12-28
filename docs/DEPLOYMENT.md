# Public Portfolio Deployment Strategy

## Current Production

- Domain: https://atulsingh.xyz
- Production branch: main
- Existing application: Static HTML landing page
- Original production baseline: e4a2280
- Backup tag: legacy-landing-v1

The current hosting provider and deployment trigger
must be verified before configuring preview hosting.

## Development Workflow

- main: Existing production website
- develop: Integration branch for the new portfolio
- feat/*: Feature development
- docs/*: Documentation
- chore/*: Infrastructure and configuration
- fix/*: Bug fixes

Individual development pull requests target develop.

Completed issues are manually closed after
implementation and validation.

## Preview Deployment

The Next.js portfolio will use isolated preview
deployments through the planned Vercel integration.

Preview deployments must not replace the
existing production domain.

Production credentials must not be shared with
untrusted preview environments.

Preview indexing should be disabled.

## Production Migration

Production migration requires:

1. Completion of applicable release issues.
2. Successful automated quality checks.
3. Successful production build.
4. Responsive interface testing.
5. Accessibility verification.
6. Performance verification.
7. Public data access verification.
8. Deployment configuration review.
9. Backup of the existing website.
10. Explicit approval for production migration.

The production domain will be transferred or
reconfigured only after the new application is ready.

## Rollback

The original static website is preserved in Git.

If production migration fails, restore the previous
deployment and applicable hosting configuration.

Database migrations must be managed separately.

## Domain Isolation

- atulsingh.xyz: Public portfolio
- os.atulsingh.xyz: Private ATUL/OS workspace

Changes to the public portfolio must not disrupt
the private workspace or its DNS configuration.

## Production Merge Recovery

During Issue #4, PR #15 was accidentally merged
into main.

- Accidental merge: 1611947
- Revert commit: 9c65d75
- Revert PR: #16
- Correct development PR: #17
- Development merge: 0f788bb

The accidental merge was reverted without
rewriting Git history.

Before production cutover, account for the
reverted merge ancestry and verify that the
proposed production tree matches the intended
development release.

## CI/CD and Preview Deployment

### Continuous Integration

Provider: GitHub Actions
Workflow: .github/workflows/ci.yml
Runtime: Node.js 24
Required check: Portfolio quality checks

Validation includes:

- Reproducible dependency installation
- ESLint
- TypeScript
- Prettier
- Production build
- HTTP smoke tests
- Legacy HTML preservation
- Tracked environment file validation

### Branch Strategy

Feature branches target develop.

Develop is the integration branch.

Main remains the legacy production branch
until the approved production cutover.

### Vercel Configuration

Project: atulsingh-portfolio
Framework: Next.js
Runtime: Node.js 24
Production branch: main

Non-production branches create previews.

The existing production domain is not attached
to the new project during foundation development.

### Environment Variables

SUPABASE_URL
SUPABASE_PUBLISHABLE_KEY
SITE_INDEXING_ENABLED=false

No privileged database credentials are used.

### Preview Security

Vercel Authentication protects the testing environment.

Search indexing remains disabled.

### Deployment Verification

Record the actual preview deployment URL,
commit SHA, validation results and known limitations.

### Production Cutover

Deferred until the approved v0.2 launch.

The accidental Issue #4 merge and revert ancestry
must be accounted for before the production merge.

DNS and custom domain changes require explicit
approval and a documented rollback procedure.
## v0.2 Production Architecture

### Public Portfolio

- Repository: atul-2710/atulsingh
- Hosting platform: Vercel
- Canonical domain: https://atulsingh.xyz
- Production branch: main
- Integration branch: develop
- Runtime: Node.js 24.x

### Domain Configuration

The apex domain serves the production portfolio.

The www hostname permanently redirects to the
canonical apex domain when configured.

The os subdomain belongs to the independently
deployed private ATUL/OS application.

### Deployment Protection

The public production domain permits anonymous
visitor access.

Preview deployments remain protected.

### Environment Configuration

Production:

- SUPABASE_URL
- SUPABASE_PUBLISHABLE_KEY
- SITE_INDEXING_ENABLED=true

Preview:

- SUPABASE_URL
- SUPABASE_PUBLISHABLE_KEY
- SITE_INDEXING_ENABLED=false

No privileged Supabase credentials are required.

### Production Migration

Production history was reconciled with the
verified development tree before domain migration.

The original landing page remains preserved
through the legacy-landing-v1 tag and the
legacy-production branch.

### Rollback Procedure

For application regressions, restore the
previous verified production deployment.

For complete migration reversal, restore
the legacy hosting assignment and relevant
backed-up DNS website records.

Do not rewrite production Git history.

The private ATUL/OS domain and authentication
configuration must remain unaffected.

### Release Process

1. Validate the release candidate.
2. Create a release preparation branch.
3. Update version and release documentation.
4. Execute the automated quality checks.
5. Merge through a reviewed production PR.
6. Verify the resulting production deployment.
7. Create an annotated Git tag.
8. Publish the GitHub Release.
9. Close the release issue and milestone.
