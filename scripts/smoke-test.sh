#!/usr/bin/env bash

set -euo pipefail

BASE_URL="http://127.0.0.1:3001"
LOG_FILE="$(mktemp)"

# Start the production application.
node node_modules/next/dist/bin/next start \
  -H 127.0.0.1 -p 3001 > "$LOG_FILE" 2>&1 &

SERVER_PID=$!

cleanup() {
  kill "$SERVER_PID" 2>/dev/null || true
  rm -f "$LOG_FILE"
}

trap cleanup EXIT

echo "Waiting for production server..."

READY=false

for i in $(seq 1 30); do
  if curl --fail --silent \
    --max-time 2 "$BASE_URL" > /dev/null; then
    READY=true
    break
  fi

  sleep 1
done

if [ "$READY" != "true" ]; then
  echo "Server failed to start."
  cat "$LOG_FILE"
  exit 1
fi

ROUTES=(
  "/"
  "/about"
  "/work"
  "/insights"
  "/now"
  "/lab"
  "/uses"
  "/achievements"
  "/contact"
  "/design-system"
  "/icon.svg"
  "/apple-icon"
  "/opengraph-image"
  "/robots.txt"
  "/sitemap.xml"
  "/lab/svd-image-compression"
)

for route in "${ROUTES[@]}"; do
  STATUS=$(curl --silent --show-error \
    --max-time 15 \
    --output /dev/null \
    --write-out "%{http_code}" \
    "$BASE_URL$route")

  if [ "$STATUS" != "200" ]; then
    echo "FAIL $route — HTTP $STATUS"
    cat "$LOG_FILE"
    exit 1
  fi

  echo "PASS $route — HTTP 200"
done

NOT_FOUND=$(curl --silent \
  --output /dev/null \
  --write-out "%{http_code}" \
  "$BASE_URL/nonexistent-smoke-test-page")

if [ "$NOT_FOUND" != "404" ]; then
  echo "FAIL: Expected HTTP 404."
  exit 1
fi

echo "PASS — Unknown route returns 404"

INDEXING_CHECK_ROUTES=(
  "/"
  "/about"
  "/work"
  "/insights"
  "/now"
  "/lab"
  "/lab/svd-image-compression"
  "/uses"
  "/contact"
  "/design-system"
)

for route in "${INDEXING_CHECK_ROUTES[@]}"; do
  HTML=$(curl --fail --silent --show-error \
    --max-time 15 \
    -A Googlebot "$BASE_URL$route")

  if ! printf '%s' "$HTML" \
    | grep -Eio '<meta[^>]*name="robots"[^>]*>' \
    | grep -Ei 'noindex' > /dev/null; then

    echo "FAIL: Expected noindex on $route"
    exit 1
  fi

  echo "PASS: Noindex metadata on $route"
done

SITEMAP=$(curl --fail --silent --show-error \
  --max-time 15 "$BASE_URL/sitemap.xml")

if printf '%s' "$SITEMAP" | grep -q '<loc>'; then
  echo "FAIL: Preview sitemap contains indexable URLs."
  exit 1
fi

echo "PASS: Preview sitemap is empty"

echo "All smoke tests passed."

if ! printf '%s' "$HTML" | grep -q 'noindex'; then
  echo "FAIL: Expected noindex metadata."
  exit 1
fi

echo "PASS — Search indexing disabled"

echo "All smoke tests passed."
