#!/usr/bin/env python3
"""Copies the publishable part of Nextcloud's Story folder into a folder Quartz can build.

  stage.py <Story folder> <staging folder>

A note is published when it, or a folder above it, carries the Nextcloud tag "Published".
Its title is its file name and its date is when it was last edited. The published note at
the top of the Story folder (the first by name if there are several) becomes the front page.
Images and other files are copied as they are. Prints a fingerprint of what was staged, so
build.sh can tell whether anything changed.
"""
import hashlib
import os
import shutil
import subprocess
import sys
from urllib.parse import quote

TAG = "Published"
ROOT = "files/Story"
CLOUD = "https://cloud.iancheung.dev"
SQL = f"""
SELECT f.fileid, f.path,
       EXISTS (SELECT 1 FROM oc_systemtag_object_mapping m JOIN oc_systemtag t ON t.id = m.systemtagid
               WHERE m.objecttype = 'files' AND m.objectid = f.fileid AND t.name = '{TAG}')
FROM oc_filecache f JOIN oc_storages s ON s.numeric_id = f.storage
WHERE s.id = 'home::ian' AND (f.path = '{ROOT}' OR f.path LIKE '{ROOT}/%');
"""


def tagged_paths():
    out = subprocess.run(
        [
            "docker",
            "exec",
            "-i",
            "cloud-db-1",
            "sh",
            "-c",
            'exec mariadb -u"$MYSQL_USER" -p"$MYSQL_PASSWORD" "$MYSQL_DATABASE" -N -B --default-character-set=utf8mb4',
        ],
        input=SQL,
        capture_output=True,
        text=True,
        check=True,
    ).stdout
    tagged, ids = set(), {}
    for line in out.splitlines():
        fileid, path, has_tag = line.split("\t")
        rel = path[len(ROOT) :].strip("/")
        ids[rel] = fileid
        if has_tag == "1":
            tagged.add(rel)
    return tagged, ids


def published(rel, tagged):
    parts = rel.split("/")
    return "" in tagged or any(
        "/".join(parts[:i]) in tagged for i in range(1, len(parts) + 1)
    )


def edit_url(rel, fileid):
    """Where the note opens for editing in Nextcloud (only its owner can sign in there)."""
    folder = "/".join(["", "Story"] + rel.split("/")[:-1])
    return f"{CLOUD}/apps/files/files/{fileid}?dir={quote(folder)}&editing=false&openfile=true"


def with_title(text, title, edit=None):
    line = 'title: "%s"\n' % title.replace("\\", "\\\\").replace('"', '\\"')
    if edit:
        line += 'editUrl: "%s"\n' % edit
    if text.startswith("---\n"):
        end = text.find("\n---", 4)
        head = text[4 : end + 1] if end != -1 else ""
        if end != -1 and not any(l.startswith("title:") for l in head.splitlines()):
            return "---\n" + line + text[4:]
        if end != -1:
            return text
    return "---\n" + line + "---\n\n" + text


def main(src, dest):
    tagged, ids = tagged_paths()
    notes, others = [], []
    for folder, dirs, files in os.walk(src):
        dirs.sort()
        for name in sorted(files):
            rel = os.path.relpath(os.path.join(folder, name), src)
            if name.endswith(".part") or name == ".DS_Store":
                continue
            if name.lower().endswith(".md"):
                if published(rel, tagged):
                    notes.append(rel)
            else:
                others.append(rel)
    top = [n for n in notes if "/" not in n]
    front = top[0] if top else None

    shutil.rmtree(dest, ignore_errors=True)
    seen = hashlib.sha256()
    for rel in others + notes:
        source = os.path.join(src, rel)
        target = os.path.join(dest, "index.md" if rel == front else rel)
        os.makedirs(os.path.dirname(target), exist_ok=True)
        stat = os.stat(source)
        if rel in notes:
            title = os.path.splitext(os.path.basename(rel))[0]
            with open(source, encoding="utf-8") as f:
                text = with_title(
                    f.read(), title, edit_url(rel, ids[rel]) if rel in ids else None
                )
            with open(target, "w", encoding="utf-8") as f:
                f.write(text)
        else:
            shutil.copyfile(source, target)
        os.utime(target, (stat.st_mtime, stat.st_mtime))
        seen.update(f"{rel}\t{stat.st_mtime_ns}\t{stat.st_size}\n".encode())
    os.makedirs(dest, exist_ok=True)
    print(seen.hexdigest())


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
