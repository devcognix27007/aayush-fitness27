#!/usr/bin/env bash
# Scaffold a new gym demo profile from the Aayush template.
#   Usage: scripts/new-gym.sh <slug>
set -euo pipefail
SLUG="${1:?Usage: new-gym.sh <slug>}"
cd "$(dirname "$0")/.."
[ -e "content/gyms/$SLUG.ts" ] && { echo "content/gyms/$SLUG.ts already exists"; exit 1; }
cp content/gyms/aayush.ts "content/gyms/$SLUG.ts"
sed -i.bak "s/slug: \"aayush\"/slug: \"$SLUG\"/; s#/gyms/aayush/#/gyms/$SLUG/#g" "content/gyms/$SLUG.ts" && rm -f "content/gyms/$SLUG.ts.bak"
mkdir -p "public/gyms/$SLUG"
cp -n public/gyms/aayush/* "public/gyms/$SLUG/"
echo "Created content/gyms/$SLUG.ts and public/gyms/$SLUG/."
echo "Now edit EVERY value in content/gyms/$SLUG.ts (name, address, phone, hours, rating, programmes…),"
echo "replace the images in public/gyms/$SLUG/, then:"
echo "  GYM=$SLUG BASE_PATH=/<repo-name> npm run build        # local build"
echo "  scripts/deploy-gh-pages.sh <owner>/<repo-name> $SLUG   # publish"
