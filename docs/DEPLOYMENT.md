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
