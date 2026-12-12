#!/usr/bin/env bash
# Fails the build if any [PLACEHOLDER or TODO strings remain in production content.
# Run with: pnpm check:placeholders

set -euo pipefail

echo "Checking for placeholders and TODOs in source..."

# Search for placeholder markers in source files (excluding node_modules, .next, scripts, tests)
RESULTS=$(grep -rn '\[PLACEHOLDER\|TODO' \
  --include="*.tsx" --include="*.ts" \
  --exclude-dir=node_modules --exclude-dir=.next --exclude-dir=__tests__ --exclude-dir=scripts \
  . 2>/dev/null || true)

if [ -n "$RESULTS" ]; then
  echo ""
  echo "⚠ Found placeholders/TODOs in source files:"
  echo ""
  echo "$RESULTS"
  echo ""
  echo "These must be resolved before production deployment."
  exit 1
else
  echo "✓ No placeholders or TODOs found. Ready for production."
  exit 0
fi
