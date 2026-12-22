#!/bin/bash
# Rebuilds the story pages when the published notes in Nextcloud's Story folder have changed
# (a note edited, added, removed, renamed, or its Published tag set or cleared). Cron runs this every minute.
#   build.sh          build if something changed
#   build.sh force    build now
#   build.sh image    rebuild the Quartz image (after editing the files in this folder), then build
set -euo pipefail
cd "$(dirname "$0")"
SRC=/var/lib/docker/volumes/cloud_nextcloud/_data/data/ian/files/Story
OUT="$PWD/../data/story"
STAMP=.last-build
exec 9>.lock; flock -n 9 || exit 0
[ "${1:-}" = image ] && docker build -q -t story-quartz . >/dev/null
seen=$(python3 stage.py "$SRC" "$PWD/staged")
if [ -z "${1:-}" ] && [ "$seen" = "$(cat "$STAMP" 2>/dev/null)" ]; then exit 0; fi
rm -rf out.tmp && mkdir out.tmp
docker run --rm -e STORY_BASE_URL="${STORY_BASE_URL:-iancheung.dev/story}" -v "$PWD/staged":/content:ro -v "$PWD/out.tmp":/work story-quartz -d /content -o /work/site >build.log 2>&1 || {
  echo "$(date -Is) build failed, see build.log"
  exit 1
}
mkdir -p "$OUT" && rsync -a --delete out.tmp/site/ "$OUT"/ && rm -rf out.tmp
echo "$seen" > "$STAMP"
echo "$(date -Is) built"
