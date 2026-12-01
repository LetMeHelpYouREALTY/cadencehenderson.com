#!/usr/bin/env bash
# Verify every URL in production sitemap.xml returns HTTP 200 (Googlebot UA).
set -euo pipefail
BASE="${1:-https://www.cadencehenderson.com}"
UA="Googlebot"
mapfile -t URLS < <(curl -fsSL -A "$UA" "$BASE/sitemap.xml" | sed -n 's:.*<loc>\(.*\)</loc>.*:\1:p')
FAIL=0
for url in "${URLS[@]}"; do
  code="000"
  for try in 1 2 3; do
    code=$(curl -fsSL -A "$UA" -o /dev/null -w '%{http_code}' --max-time 30 "$url" || echo "000")
    [[ "$code" == "200" ]] && break
    sleep 1
  done
  if [[ "$code" != "200" ]]; then
    echo "FAIL $code $url"
    FAIL=$((FAIL + 1))
  fi
done
echo "Checked ${#URLS[@]} URLs; failures: $FAIL"
exit "$FAIL"