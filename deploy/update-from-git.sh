#!/bin/bash
# Pull fixbazi-deploy and rebuild on the VPS.
# GitHub-hosted runners cannot open inbound SSH to this Iranian VPS, so the
# server fetches the branch itself. GitHub SSH is forced to the namaking key
# in /root/.ssh/config, so this script must use the fixbazi deploy key.
set -euo pipefail

APP_DIR="/root/fixbazi"
BRANCH="fixbazi-deploy"
COMPOSE_FILE="$APP_DIR/docker-compose.vps.yml"
COMPOSE_FALLBACK="/usr/local/share/fixbazi/docker-compose.vps.yml"
LOCK_FILE="/var/lock/fixbazi-update.lock"
KEY_FILE="/root/.ssh/github_fixbazi"

exec 9>"$LOCK_FILE"
if ! flock -n 9; then
  exit 0
fi

log() {
  printf '%s %s\n' "$(date -u +'%Y-%m-%dT%H:%M:%SZ')" "$*"
}

if [ ! -d "$APP_DIR/.git" ]; then
  log "missing git repo at $APP_DIR" >&2
  exit 1
fi

if [ ! -f "$KEY_FILE" ]; then
  log "missing GitHub deploy key $KEY_FILE" >&2
  exit 1
fi

export GIT_SSH_COMMAND="ssh -i $KEY_FILE -o IdentitiesOnly=yes -o StrictHostKeyChecking=accept-new"

cd "$APP_DIR"

remote_sha="$(git ls-remote origin "refs/heads/$BRANCH" | awk '{print $1}')"
if [ -z "$remote_sha" ]; then
  log "could not read origin/$BRANCH" >&2
  exit 1
fi

local_sha=""
if [ -f "$APP_DIR/DEPLOY_SHA" ]; then
  local_sha="$(tr -d '[:space:]' < "$APP_DIR/DEPLOY_SHA")"
fi

if [ "$remote_sha" = "$local_sha" ]; then
  exit 0
fi

log "updating $local_sha -> $remote_sha"

env_backup=""
if [ -f "$APP_DIR/.env" ]; then
  env_backup="$(mktemp)"
  cp "$APP_DIR/.env" "$env_backup"
fi

previous_image=""
if docker image inspect fixbazi-fixbazi:latest >/dev/null 2>&1; then
  previous_image="fixbazi-fixbazi:previous"
  docker tag fixbazi-fixbazi:latest "$previous_image"
elif docker image inspect fixbazi-fixbazi >/dev/null 2>&1; then
  previous_image="fixbazi-fixbazi:previous"
  docker tag fixbazi-fixbazi "$previous_image"
fi

restore_env() {
  if [ -n "$env_backup" ] && [ -f "$env_backup" ]; then
    cp "$env_backup" "$APP_DIR/.env"
    rm -f "$env_backup"
  fi
}

rollback() {
  log "health check failed; rolling back" >&2
  if [ -n "$previous_image" ]; then
    docker tag "$previous_image" fixbazi-fixbazi:latest
    docker compose -f "$COMPOSE_FILE" up -d --force-recreate --no-build --remove-orphans || true
  fi
}

trap restore_env EXIT

git fetch --depth 1 origin "$BRANCH"
git reset --hard FETCH_HEAD
git checkout -B "$BRANCH" FETCH_HEAD
restore_env
trap - EXIT

if [ ! -f "$APP_DIR/.env" ]; then
  log "missing $APP_DIR/.env" >&2
  exit 1
fi

if [ ! -f "$COMPOSE_FILE" ] && [ -f "$COMPOSE_FALLBACK" ]; then
  cp "$COMPOSE_FALLBACK" "$COMPOSE_FILE"
fi

if [ ! -f "$COMPOSE_FILE" ]; then
  log "missing docker-compose.vps.yml" >&2
  exit 1
fi

set -a
# shellcheck disable=SC1091
. "$APP_DIR/.env"
set +a

docker compose -f "$COMPOSE_FILE" build
docker compose -f "$COMPOSE_FILE" up -d --force-recreate --remove-orphans

ok=0
for _ in $(seq 1 40); do
  code="$(curl -s -o /dev/null -w '%{http_code}' http://127.0.0.1:3001/ || true)"
  if [ "$code" = "200" ]; then
    ok=1
    break
  fi
  sleep 3
done

if [ "$ok" -ne 1 ]; then
  rollback
  exit 1
fi

printf '%s\n' "$remote_sha" > "$APP_DIR/DEPLOY_SHA"
docker image prune -f >/dev/null
log "deployed $remote_sha"
