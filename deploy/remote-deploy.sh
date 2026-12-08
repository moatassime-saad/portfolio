#!/usr/bin/env bash
# =============================================================================
# Runs on the production server (as root), called over SSH by
# .github/workflows/deploy.yml. Idempotent, safe to re-run.
#
#   1. Pulls the image the workflow pushed to GitHub Container Registry and
#      (re)starts the container.
#   2. Waits until both sites answer from the container.
#   3. Installs the server's Nginx site file (deploy/nginx/host.conf).
#      `nginx -t` runs before any reload, and a failing test puts everything
#      back as it was. No other site on the server is touched.
#   4. Checks both sites, and the redirect for unknown names, through Nginx.
#
# From the caller: IMAGE_NAME, IMAGE_TAG, APP_PORT, SITE_HOST, HOME_HOST, and
# for a private image GHCR_USER with the registry token on standard input.
# =============================================================================
set -euo pipefail
cd "$(dirname "$0")/.."

: "${IMAGE_NAME:?IMAGE_NAME is required}"
: "${IMAGE_TAG:?IMAGE_TAG is required}"
: "${APP_PORT:?APP_PORT is required}"
: "${SITE_HOST:?SITE_HOST is required}"
: "${HOME_HOST:?HOME_HOST is required}"

log() { printf '\n==> %s\n' "$*"; }
compose() { docker compose -f docker-compose.yml -f docker-compose.prod.yml "$@"; }

# One deploy at a time on this server.
exec 9>/var/lock/portfolio-deploy.lock
flock -w 600 9

# The token only lives for this deploy, and the login is removed at the end.
if [ -n "${GHCR_USER:-}" ]; then
  log "Logging in to ghcr.io"
  docker login ghcr.io -u "$GHCR_USER" --password-stdin
  trap 'docker logout ghcr.io >/dev/null 2>&1 || true' EXIT
fi

# Compose reads these, so `docker compose ... ps` also works by hand later.
cat > .env <<ENV
IMAGE_NAME=$IMAGE_NAME
IMAGE_TAG=$IMAGE_TAG
APP_PORT=$APP_PORT
ENV

log "Pulling $IMAGE_NAME:$IMAGE_TAG"
compose pull

log "Starting the container"
compose up -d --remove-orphans

log "Waiting for the container on 127.0.0.1:$APP_PORT"
ok=
for _ in $(seq 1 30); do
  if curl -fsS -o /dev/null "http://127.0.0.1:$APP_PORT/health"; then ok=1; break; fi
  sleep 2
done
if [ -z "$ok" ]; then
  compose logs --tail=60 || true
  echo "The container does not answer on 127.0.0.1:$APP_PORT/health" >&2
  exit 1
fi
for host in "$SITE_HOST" "$HOME_HOST"; do
  curl -fsS -o /dev/null -H "Host: $host" "http://127.0.0.1:$APP_PORT/" \
    || { echo "The container does not serve $host" >&2; exit 1; }
done

log "Nginx site for $HOME_HOST, $SITE_HOST and every unknown name"
site=/etc/nginx/sites-available/moatassime.conf
link=/etc/nginx/sites-enabled/moatassime.conf
# The site file of the earlier portfolio (plain files in /var/www/saad). It
# claims the same name, so it is switched off; the file itself is left there.
old_link=/etc/nginx/sites-enabled/saad

backup=
had_old_link=
if [ -f "$site" ]; then backup=$(mktemp); cp "$site" "$backup"; fi
if [ -L "$old_link" ]; then had_old_link=$(readlink "$old_link"); fi

sed "s/__APP_PORT__/$APP_PORT/g" deploy/nginx/host.conf > "$site"
chmod 644 "$site"
ln -sfn "$site" "$link"
rm -f "$old_link"

if nginx -t; then
  systemctl reload nginx
else
  echo "nginx -t failed: putting the previous files back" >&2
  if [ -n "$backup" ]; then cp "$backup" "$site"; else rm -f "$link" "$site"; fi
  if [ -n "$had_old_link" ]; then ln -sfn "$had_old_link" "$old_link"; fi
  nginx -t && systemctl reload nginx || true
  exit 1
fi
[ -n "$backup" ] && rm -f "$backup"

log "Checking the sites through the server's Nginx"
for host in "$SITE_HOST" "$HOME_HOST"; do
  ok=
  for _ in $(seq 1 10); do
    if curl -fsS -o /dev/null -H "Host: $host" "http://127.0.0.1/"; then ok=1; break; fi
    sleep 2
  done
  [ -n "$ok" ] || { echo "$host does not answer through Nginx" >&2; exit 1; }
  echo "$host answers"
done

target=$(curl -s -o /dev/null -w '%{redirect_url}' -H "Host: no-such-name.$HOME_HOST" "http://127.0.0.1/")
if [ "$target" != "https://$HOME_HOST/" ]; then
  echo "An unknown name is not sent to https://$HOME_HOST/ (got: ${target:-nothing})" >&2
  exit 1
fi
echo "unknown names go to $target"

# Keep only this release and :latest of this image.
docker images "$IMAGE_NAME" --format '{{.Tag}}' | grep -vxE "$IMAGE_TAG|latest" \
  | xargs -r -I{} docker rmi "$IMAGE_NAME:{}" >/dev/null 2>&1 || true

log "Live: $IMAGE_NAME:$IMAGE_TAG"
compose ps
