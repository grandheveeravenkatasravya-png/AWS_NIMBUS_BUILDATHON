#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"
echo "MEDHA install and verification"
command -v node >/dev/null || { echo "Node.js is not installed."; exit 1; }
NODE_MAJOR="$(node -p 'Number(process.versions.node.split(".")[0])')"
if [ "$NODE_MAJOR" -lt 22 ]; then
  echo "Node.js 22+ required. Detected $(node -v)."
  exit 1
fi
command -v npm >/dev/null || { echo "npm is not installed."; exit 1; }

if [ ! -f .env ]; then cp .env.example .env; echo "Created .env from .env.example"; fi

echo "Installing dependencies..."
npm install --no-audit --no-fund

echo "Running source checks..."
npm test

echo "Running production build..."
npm run build

echo
echo "All install-time checks and production build passed."
echo "Start backend: npm run server"
echo "Start frontend in a second terminal: npm run dev"
