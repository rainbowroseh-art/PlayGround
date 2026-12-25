#!/usr/bin/env bash
set -euo pipefail

# Per-command timing for capture steps.
timed() { /usr/bin/time -p "$@"; }

: "${CAPTURE_URL:?CAPTURE_URL is required}"
: "${CAPTURE_DIR:?CAPTURE_DIR is required}"
RUNTIME_DIR="${RUNTIME_DIR:-/home/runner/work/_temp/omgithub-runtime}"
CAPTURE_SCRIPT="$RUNTIME_DIR/scripts/default-capture.mjs"

timed test -f "$CAPTURE_SCRIPT"
timed mkdir -p "$CAPTURE_DIR"
timed rm -f "$CAPTURE_DIR/final-desktop.png" "$CAPTURE_DIR/final-mobile.png"

# default-capture opens CAPTURE_URL in its own Playwright Chromium, waits for
# render/fonts, writes desktop + mobile PNGs, closes the browser, and maps
# temporary browser/navigation failures to exit code 75.
timed node "$CAPTURE_SCRIPT"

for name in final-desktop.png final-mobile.png; do
  timed test -s "$CAPTURE_DIR/$name"
  timed node -e '
    const fs = require("node:fs");
    const png = fs.readFileSync(process.argv[1]);
    if (png.length < 24 || png.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") {
      console.error("Invalid PNG capture: " + process.argv[1]);
      process.exit(1);
    }
  ' "$CAPTURE_DIR/$name"
done
