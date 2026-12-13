#!/usr/bin/env bash
# Publishes a folder to the gh-pages branch, or removes one (empty source), retrying when parallel runs push at once.
#   scripts/publish-preview.sh <folder on gh-pages> <source dir, or "" to remove> <commit message>
set -euo pipefail
dest="$1"; src="$2"; msg="$3"
[[ "$dest" =~ ^[A-Za-z0-9._-]+$ ]] || { echo "bad folder name: $dest"; exit 1; }
[ -n "$src" ] && src=$(cd "$src" && pwd)
work=$(mktemp -d)

for attempt in $(seq 1 10); do
	git fetch -q --depth=1 origin gh-pages
	rm -rf "$work/site"
	git worktree prune
	git worktree add -q --detach "$work/site" FETCH_HEAD
	rm -rf "${work:?}/site/$dest"
	[ -n "$src" ] && cp -R "$src" "$work/site/$dest"
	(
		cd "$work/site"
		git add -A
		if git diff --cached --quiet; then echo "nothing to change in $dest/"; exit 0; fi
		git -c user.name="github-actions[bot]" -c user.email="41898282+github-actions[bot]@users.noreply.github.com" \
			commit -q -m "$msg"
		git push -q origin HEAD:gh-pages
	) && { echo "gh-pages: $msg"; exit 0; }
	echo "push conflict (attempt $attempt), retrying"
	sleep $((RANDOM % 5 + attempt))
done
echo "could not publish $dest after 10 attempts"
exit 1
