#!/bin/bash
# Images in a Nextcloud markdown note live in a hidden folder beside it, ".attachments.<note file id>".
# The Class access rule only opens what is tagged Public, so a note tagged on its own would show
# without its images. This keeps each such folder's Public tag in step with its note:
# tagged when the note is tagged, untagged when it is not. Runs from cron every 5 minutes.
set -euo pipefail
TAG=4   # system tag "Public"
SQL="
INSERT IGNORE INTO oc_systemtag_object_mapping (objectid, objecttype, systemtagid)
SELECT a.fileid, 'files', $TAG
FROM oc_filecache a
JOIN oc_systemtag_object_mapping n
  ON n.objecttype = 'files' AND n.systemtagid = $TAG AND n.objectid = SUBSTRING_INDEX(a.name, '.', -1)
WHERE a.path LIKE 'files/Class/%' AND a.name REGEXP '^[.]attachments[.][0-9]+\$';

DELETE m FROM oc_systemtag_object_mapping m
JOIN oc_filecache a ON a.fileid = m.objectid
LEFT JOIN oc_systemtag_object_mapping n
  ON n.objecttype = 'files' AND n.systemtagid = $TAG AND n.objectid = SUBSTRING_INDEX(a.name, '.', -1)
WHERE m.objecttype = 'files' AND m.systemtagid = $TAG
  AND a.path LIKE 'files/Class/%' AND a.name REGEXP '^[.]attachments[.][0-9]+\$'
  AND n.objectid IS NULL;
"
docker exec -i cloud-db-1 sh -c 'exec mariadb -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE"' <<<"$SQL"
