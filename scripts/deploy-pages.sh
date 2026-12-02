#!/usr/bin/env bash
# Build the deck for GitHub Pages and publish it as a new commit on gh-pages.
# Live at: https://anson1eechun.github.io/coco-slides/
set -euo pipefail
cd "$(dirname "$0")/.."
root=$(pwd)

OPEN_SLIDE_BASE=/coco-slides/ npm run build

# Deep links like /coco-slides/s/coco need the SPA shell as the 404 page.
cp dist/index.html dist/404.html
touch dist/.nojekyll

work=$(mktemp -d)
git clone -q --branch gh-pages --single-branch "$(git remote get-url origin)" "$work"
git -C "$work" rm -rq --ignore-unmatch .
rsync -a --exclude .git "$root/dist/" "$work/"
git -C "$work" add -A
git -C "$work" -c user.name="$(git config user.name)" -c user.email="$(git config user.email)" \
  commit -q -m "Deploy deck build to GitHub Pages"
git -C "$work" push -q origin gh-pages
echo "Deployed. GitHub Pages usually updates within a minute: https://anson1eechun.github.io/coco-slides/"
