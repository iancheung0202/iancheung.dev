#!/usr/bin/env bash
# Runs on the VPS (called by the GitHub deploy job, or by hand):
# pull main, rebuild the container, smoke test, roll back if it does not come up.
set -euo pipefail
cd "$(dirname "$0")/.."

image=iancheung-dev-site
if docker image inspect "$image" >/dev/null 2>&1; then
  docker tag "$image" "$image:previous"
fi

git fetch -q origin main
git merge --ff-only origin/main || {
  echo "cannot fast-forward: commit or stash the local changes on the VPS first"
  exit 1
}

# the footer line shows which commit this copy was built from
BUILD_COMMIT=$(git rev-parse --short HEAD)
BUILD_DATE=$(git log -1 --format=%cd --date=format:%Y.%m.%d)
export BUILD_COMMIT BUILD_DATE

docker compose up -d --build

if scripts/smoke.sh http://localhost:8085; then
  echo "deployed $(git rev-parse --short HEAD)"
  # the class page and the story pages carry the same header and footer line
  cloud/deploy.sh || echo "class page files not updated"
  story/build.sh image || echo "story pages not rebuilt"
  docker image prune -f >/dev/null
  exit 0
fi

echo "smoke test failed, rolling back"
docker compose logs --tail=50 site || true
if docker image inspect "$image:previous" >/dev/null 2>&1; then
  docker tag "$image:previous" "$image"
  docker compose up -d --no-build
fi
exit 1
