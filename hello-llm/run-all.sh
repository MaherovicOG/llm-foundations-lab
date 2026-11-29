#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

echo "========== TEMPERATURE EXPERIMENT =========="
node temperature.mjs

echo
echo "========== TOP-P EXPERIMENT =========="
node top-p.mjs

echo
echo "========== MAX-TOKENS EXPERIMENT =========="
node max-tokens.mjs
