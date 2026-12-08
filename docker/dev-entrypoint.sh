#!/bin/sh
# Local development inside Docker: installs packages when they are missing or
# out of date, then runs both Vite servers with hot reload.
set -e

# The compose bind mount hides whatever the image had in /app, so packages are
# installed here, into the node_modules volume.
if [ ! -x node_modules/.bin/vite ] || [ package-lock.json -nt node_modules/.package-lock.json ]; then
  echo "Installing packages..."
  npm ci --no-audit --no-fund
fi

npm run images

# 0.0.0.0 so the ports published by compose reach the servers.
# The entry page runs beside the portfolio, which keeps the container alive.
npx vite --config vite.home.config.ts --host 0.0.0.0 --port 5177 --strictPort &
exec npx vite --host 0.0.0.0 --port 5173 --strictPort
