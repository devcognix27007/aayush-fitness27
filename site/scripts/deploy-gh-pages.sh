#!/usr/bin/env bash
# Build one gym's site and publish it to the gh-pages branch of a GitHub repo.
#
#   Usage:  scripts/deploy-gh-pages.sh <owner/repo> [gym-slug] [base-path]
#   e.g.    scripts/deploy-gh-pages.sh devcognix27007/aayush-fitness27 aayush
#           scripts/deploy-gh-pages.sh someowner/iron-house-gym ironhouse
#
#   gym-slug   profile in content/gyms/<slug>.ts           (default: $GYM or "aayush")
#   base-path  Pages project path                           (default: "/<repo-name>")
#
# Pages URL will be https://<owner>.github.io/<repo-name>/
# Auth: uses your git credentials; or set GITHUB_TOKEN to push with a token.
# The gh-pages branch is replaced with a single fresh commit on each deploy.
set -euo pipefail

REPO="${1:?Usage: deploy-gh-pages.sh <owner/repo> [gym-slug] [base-path]}"
OWNER="${REPO%%/*}"
NAME="${REPO##*/}"
GYM_SLUG="${2:-${GYM:-aayush}}"
BASE="${3:-/$NAME}"
ORIGIN="https://$(echo "$OWNER" | tr '[:upper:]' '[:lower:]').github.io"

SITE_DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$SITE_DIR"

[ -f "content/gyms/$GYM_SLUG.ts" ] || { echo "No profile content/gyms/$GYM_SLUG.ts"; exit 1; }
[ -d node_modules ] || npm ci

echo "▶ Building gym=$GYM_SLUG basePath=$BASE origin=$ORIGIN"
rm -rf out .next
GYM="$GYM_SLUG" BASE_PATH="$BASE" SITE_ORIGIN="$ORIGIN" npx next build

# Ship only this gym's images
for d in out/gyms/*/; do
  [ "$(basename "$d")" = "$GYM_SLUG" ] || rm -rf "$d"
done
touch out/.nojekyll

if [ -n "${GITHUB_TOKEN:-}" ]; then
  REMOTE="https://x-access-token:${GITHUB_TOKEN}@github.com/${REPO}.git"
else
  REMOTE="https://github.com/${REPO}.git"
fi

TMP="$(mktemp -d)"
cp -a out/. "$TMP/"
cd "$TMP"
git init -q -b gh-pages
git add -A
git -c user.name="${GIT_AUTHOR_NAME:-devcognix27007}" \
    -c user.email="${GIT_AUTHOR_EMAIL:-366625727+devcognix27007@users.noreply.github.com}" \
    commit -q -m "Deploy $GYM_SLUG site ($(date -u +%Y-%m-%dT%H:%MZ))"
GITCFG=()
[ -n "${SSL_CERT_FILE:-}" ] && GITCFG=(-c "http.sslCAInfo=$SSL_CERT_FILE")
git "${GITCFG[@]}" push -f "$REMOTE" gh-pages
echo "✔ Deployed: commit $(git rev-parse HEAD)"
echo "  Enable Pages (Settings → Pages → Deploy from branch → gh-pages / root) if not already on."
echo "  URL: ${ORIGIN}${BASE}/"
rm -rf "$TMP"
