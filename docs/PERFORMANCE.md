# Performance

## Targets

- Lighthouse Performance: 90+
- Lighthouse Accessibility: 100
- Lighthouse Best Practices: 95+
- Lighthouse SEO: 95+ after production indexing

Core Web Vitals targets:

- LCP <= 2.5 seconds
- CLS <= 0.1
- INP <= 200 milliseconds

## Audit Workflow

1. npm run build
2. npm run start
3. npm run audit -- baseline
4. npm run audit:summary -- baseline

After optimization, repeat using the final label.

## Optimizations

- Production build auditing.
- Bounded particle density.
- Canvas resolution limits.
- Animation lifecycle cleanup.
- Hidden-tab animation pausing.
- Reduced-motion handling.
- Manual atmospheric effects control.
- Reserved space for asynchronous weather.
- Server-side public database queries.

## Audit Results

Insert measured baseline and final results.

Record the audit date, browser version,
Lighthouse version and test environment.

## Limitations

Local laboratory metrics do not represent
real-user Core Web Vitals.

Production indexing remains disabled
until explicitly approved.

HTTPS preview audits will follow in Issue #10.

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
