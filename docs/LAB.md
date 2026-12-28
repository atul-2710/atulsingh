# Lab Architecture

## Purpose

Lab is the experimental space within the
ATUL public portfolio.

It provides a place for creative coding,
small prototypes and technical demonstrations
that do not require complete product development.

## Architecture

Experiment metadata is maintained in
src/lib/config/lab.ts.

Reusable presentation components are maintained
in src/components/lab.

Pure computational functions are maintained
in src/lib/lab.

Individual experiment routes are located under
src/app/(portfolio)/lab.

## Development Principles

- Prefer client-side computation when practical.
- Avoid unnecessary dependencies.
- Preserve accessibility and responsive design.
- Clearly distinguish planned and working features.
- Document mathematical and technical limitations.
- Avoid exposing private workspace information.

## Testing

Run:

    npm run test:lab

Mathematical regression tests are located in tests/.

The production HTTP smoke test verifies that
the experiment route remains accessible.

## Future Development

Experiments may eventually include interactive
visualizations, numerical computation, connected
device simulations and applied machine learning.

New experiments should be introduced independently
without affecting existing portfolio functionality.
