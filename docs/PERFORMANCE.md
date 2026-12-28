

## Baseline Audit — 28 December 2026

Environment: Local Next.js production build
Framework: Next.js 16.5.3
Audit tool: Lighthouse CLI
Total audits: 10

| Page | Desktop | Mobile |
|---|---:|---:|
| Home | 100 | 93 |
| About | 100 | 100 |
| Contact | 100 | 100 |
| Work | 100 | 96 |
| Insights | 100 | 100 |

### Aggregate Results

- Average Performance: 98.9/100
- Desktop Performance: 100/100
- Mobile Performance: 97.8/100
- Accessibility: 100/100 across all audits
- Best Practices: 100/100 across all audits
- SEO: 66/100 across all audits

### Findings

- All performance scores exceed or meet the target.
- All measured LCP and CLS values meet good thresholds.
- Mobile homepage TBT requires investigation (330 ms).
- Indexing is intentionally disabled during development.
- Exact SEO audit failures require inspection.

### Limitations

These are local laboratory measurements.
Automated accessibility scores do not establish
WCAG 2.2 AA conformance.

## v0.2 Visual Refinement Audit

Session 030 extends Lighthouse coverage to
all eight primary portfolio routes.

Report directories:

- reports/lighthouse/v02-before
- reports/lighthouse/v02-after

Each audit includes mobile and desktop reports.

Performance results must be reviewed before
merging visual refinement changes.

Search indexing remains disabled during
preview development.

Raw Lighthouse reports remain excluded
from version control.
