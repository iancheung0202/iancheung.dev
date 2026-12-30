#!/bin/bash
# Loads base.css + fonts.css into Nextcloud's Custom CSS app and nav.js into its JSLoader app.
set -euo pipefail
cd "$(dirname "$0")"
python3 - <<"PY"
import json, time, urllib.request
t = str(int(time.time()))
# the footer line: same links and version as the site is serving now
build = urllib.request.urlopen("http://localhost:8085/api/build").read().decode()
nav = open("nav.js").read().replace("/*BUILD*/null/*BUILD*/", build)
css = open("base.css").read() + "\n" + open("fonts.css").read()
json.dump({"apps": {"theming_customcss": {"customcss": css, "cachebuster": t},
                    "jsloader": {"snippet": nav, "cachebuster": t}}}, open("imp.json", "w"))
PY
docker cp imp.json cloud-app-1:/tmp/imp.json
rm imp.json
docker exec -u www-data cloud-app-1 php occ config:import /tmp/imp.json | tail -1
docker exec cloud-app-1 rm /tmp/imp.json
