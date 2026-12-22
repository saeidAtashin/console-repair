#!/bin/bash
# Install the VPS pull-based auto deploy for fixbazi.ir
set -euo pipefail

APP_DIR="/root/fixbazi"
INSTALL_PATH="/usr/local/sbin/fixbazi-update.sh"
CRON_FILE="/etc/cron.d/fixbazi-update"
LOG_FILE="/var/log/fixbazi-update.log"

if [ ! -f "$APP_DIR/deploy/update-from-git.sh" ]; then
  echo "missing $APP_DIR/deploy/update-from-git.sh" >&2
  exit 1
fi

install -m 0755 "$APP_DIR/deploy/update-from-git.sh" "$INSTALL_PATH"
mkdir -p /usr/local/share/fixbazi
if [ -f "$APP_DIR/docker-compose.vps.yml" ]; then
  install -m 0644 "$APP_DIR/docker-compose.vps.yml" /usr/local/share/fixbazi/docker-compose.vps.yml
fi
touch "$LOG_FILE"
chmod 0644 "$LOG_FILE"

cat > "$CRON_FILE" <<'EOF'
SHELL=/bin/bash
PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin
* * * * * root /usr/local/sbin/fixbazi-update.sh >> /var/log/fixbazi-update.log 2>&1
EOF
chmod 0644 "$CRON_FILE"

echo "Installed $INSTALL_PATH and $CRON_FILE"
