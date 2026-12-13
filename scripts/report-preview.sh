#!/usr/bin/env bash
# Reports a preview link to a factory work item's open stage run, as the preview_url artifact.
# If the stage's artifact schema doesn't allow preview_url yet, it falls back to reporting the link as progress.
#   PORT_CLIENT_ID=... PORT_CLIENT_SECRET=... scripts/report-preview.sh <work item> <url>
set -euo pipefail
wi="$1"; url="$2"
api=https://api.port.io

token=$(curl -sf -X POST "$api/v1/auth/access_token" -H 'Content-Type: application/json' \
	-d "$(jq -n --arg i "$PORT_CLIENT_ID" --arg s "$PORT_CLIENT_SECRET" '{clientId:$i,clientSecret:$s}')" | jq -r .accessToken)

item=$(curl -s "$api/v1/factory/work-items/$wi" -H "Authorization: Bearer $token")
run=$(echo "$item" | jq -r '[.stageRuns[]? | select(.state == "running" or .state == "open")][0].identifier // empty')
if [ -z "$run" ]; then
	echo "$wi has no open stage run, nothing to report ($(echo "$item" | jq -c '{ok, state: .workItem.state, stage: .workItem.stage}'))"
	exit 0
fi

report() {
	curl -s -o /tmp/report.json -w '%{http_code}' -X POST "$api/v1/factory/work-items/$wi/report" \
		-H "Authorization: Bearer $token" -H 'Content-Type: application/json' -d "$1"
}
code=$(report "$(jq -n --arg r "$run" --arg u "$url" '{stage_run:$r, artifacts:{preview_url:$u}}')")
if [ "$code" -lt 300 ]; then echo "reported preview_url to $wi ($run)"; exit 0; fi
echo "artifact report refused ($code): $(cat /tmp/report.json)"

code=$(report "$(jq -n --arg r "$run" --arg u "$url" '{stage_run:$r, progress:("Preview: " + $u)}')")
if [ "$code" -lt 300 ]; then echo "reported the preview as progress on $wi ($run)"; exit 0; fi
echo "progress report refused ($code): $(cat /tmp/report.json)"
exit 1
