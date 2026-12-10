#!/usr/bin/env bash
# Open a factory branch for human takeover in its own worktree, so the demo
# checkout (running dev:sync on main) is never switched off main.
# Usage: scripts/takeover-worktree.sh <branch> [--run]
#   e.g. scripts/takeover-worktree.sh factory/wi-b1ce51f4 --run   (dev server on :5174)
set -euo pipefail
BRANCH="${1:?usage: takeover-worktree.sh <branch> [--run]}"
ROOT="$(git rev-parse --show-toplevel)"
DIR="$(dirname "$ROOT")/factory-demo-takeover/${BRANCH//\//-}"

git -C "$ROOT" fetch --quiet origin "$BRANCH" || true
if [ ! -d "$DIR" ]; then
  mkdir -p "$(dirname "$DIR")"
  if git -C "$ROOT" show-ref --verify --quiet "refs/heads/$BRANCH"; then
    git -C "$ROOT" worktree add "$DIR" "$BRANCH"
  else
    git -C "$ROOT" worktree add -b "$BRANCH" "$DIR" "origin/$BRANCH"
  fi
fi
# Never symlink node_modules to the demo checkout: npm ci/install in the worktree would wipe the demo's.
# The worktree gets its own copy (a symlink left by an older version of this script is replaced).
[ -L "$DIR/node_modules" ] && rm "$DIR/node_modules"
[ -d "$DIR/node_modules" ] || (cd "$DIR" && npm ci --no-audit --no-fund --silent)
echo "Takeover worktree ready: $DIR"
if [ "${2:-}" = "--run" ]; then cd "$DIR" && exec npx vite --port 5174; fi
