#!/usr/bin/env bash

set -euo pipefail

BASE_URL="http://localhost:3001"
LABEL="${1:-latest}"

case "$LABEL" in
  baseline|final|latest) ;;
  *) echo "Use baseline, final, or latest"; exit 1 ;;
esac

REPORT_DIR="reports/lighthouse/$LABEL"

mkdir -p "$REPORT_DIR"

curl --fail --silent "$BASE_URL" > /dev/null

for route in home about work insights contact; do
  path="/$route"

  if [ "$route" = "home" ]; then
    path="/"
  fi

  echo "Auditing $route — Mobile"

  npm exec -- lighthouse "$BASE_URL$path" \
    --chrome-flags="--headless" \
    --only-categories=performance,accessibility,best-practices,seo \
    --output=html \
    --output=json \
    --output-path="$REPORT_DIR/$route-mobile"

  echo "Auditing $route — Desktop"

  npm exec -- lighthouse "$BASE_URL$path" \
    --preset=desktop \
    --chrome-flags="--headless" \
    --only-categories=performance,accessibility,best-practices,seo \
    --output=html \
    --output=json \
    --output-path="$REPORT_DIR/$route-desktop"
done

echo "Reports saved to $REPORT_DIR"
