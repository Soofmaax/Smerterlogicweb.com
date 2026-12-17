#!/usr/bin/env bash
set -euo pipefail

# Both suites use the same build. Indexing needs HTTPS host aliases, while
# the consent fixture uses the loopback origin allowed by GTM-LOCALTEST.
logs=$(mktemp -d)
export CHROMIUM_BIN
CHROMIUM_BIN=${CHROMIUM_PATH:-$(python -c 'from playwright.sync_api import sync_playwright; p = sync_playwright().start(); print(p.chromium.executable_path); p.stop()')}
worker_pid=""
stop_worker() {
  if [[ -n "$worker_pid" ]]; then
    kill "$worker_pid" 2>/dev/null || true
    wait "$worker_pid" 2>/dev/null || true
    worker_pid=""
  fi
}
trap stop_worker EXIT

start_worker() {
  local port=$1 protocol=$2
  shift 2
  node_modules/.bin/wrangler dev --local --ip 127.0.0.1 --port "$port" \
    --local-protocol "$protocol" "$@" >"$logs/$port.log" 2>&1 &
  worker_pid=$!
  for ((attempt=0; attempt<60; attempt++)); do
    if curl --silent --fail --insecure --max-time 2 "$protocol://127.0.0.1:$port/manifest.webmanifest" >/dev/null; then
      return
    fi
    kill -0 "$worker_pid" 2>/dev/null || break
    sleep 1
  done
  cat "$logs/$port.log" >&2
  return 1
}

start_worker 18199 https
WORKER_PORT=18199 python tests/public_worker_robots.py
stop_worker
start_worker 18200 https --var SLW_PUBLIC_INDEXING:off
WORKER_PORT=18200 EXPECT_PUBLIC_INDEXING=off python tests/public_worker_robots.py
stop_worker
start_worker 13117 http
SLW_TEST_URL=http://127.0.0.1:13117 python tests/recette-audience.py
