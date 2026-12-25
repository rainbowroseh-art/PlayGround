#!/usr/bin/env bash
set -euo pipefail

# Per-command timing for startup/build/install steps.
timed() { /usr/bin/time -p "$@"; }

PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_ROOT"
export PORT="${PORT:-3000}"

# Install dependencies when node_modules is missing or manifests changed.
if [[ ! -d node_modules ]] \
  || [[ ! -f node_modules/.package-lock.json ]] \
  || [[ package.json -nt node_modules/.package-lock.json ]] \
  || [[ package-lock.json -nt node_modules/.package-lock.json ]]; then
  timed npm ci --no-audit --no-fund
fi

# Build the browser bundle and static dist/ output when stale or missing.
needs_build=false
if [[ ! -f public/app.js ]] || [[ ! -f public/app.css ]] || [[ ! -f dist/index.html ]]; then
  needs_build=true
elif [[ -n "$(find src index.html scripts/build.mjs package.json -type f -newer dist/index.html -print -quit 2>/dev/null)" ]]; then
  needs_build=true
fi
if [[ "$needs_build" == true ]]; then
  timed node scripts/build.mjs
fi

# Publish the static deployment directory for the controller.
WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
timed mkdir -p "$WEB_DIR"
timed env DEPLOY_PROJECT="$PROJECT_ROOT" DEPLOY_DIR="$PROJECT_ROOT/dist" DEPLOY_FILE="$WEB_DIR/deployment-output.json" \
  node -e 'const fs = require("node:fs"); fs.writeFileSync(process.env.DEPLOY_FILE, JSON.stringify({ project: process.env.DEPLOY_PROJECT, directory: process.env.DEPLOY_DIR }));'

# Serve in the foreground; the controller manages this process in tmux.
timed echo "PAWNFALL starting on http://0.0.0.0:${PORT} (dist: ${PROJECT_ROOT}/dist)"
exec node server.js
