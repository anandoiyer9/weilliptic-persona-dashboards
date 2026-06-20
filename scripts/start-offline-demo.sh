#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

if command -v node >/dev/null 2>&1; then
  NODE_BIN="$(command -v node)"
elif [ -x "$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node" ]; then
  NODE_BIN="$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node"
else
  echo "Could not find Node.js. Open public/index.html directly for the zero-server demo." >&2
  exit 1
fi

cd "$REPO_DIR"
export WEILLIPTIC_MODE="${WEILLIPTIC_MODE:-offline}"
exec "$NODE_BIN" server.mjs
