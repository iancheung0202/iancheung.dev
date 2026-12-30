# Story pages

I write the [story pages](https://iancheung.dev/story/) as notes in the `Story` folder of my Nextcloud. [Quartz](https://quartz.jzhao.xyz) turns them into a site in `../data/story`, and the Flask app serves that at `/story/`.

## Publishing a note

Tag the note `Published` in Nextcloud, or tag a folder above it. That is all; a note needs no front matter.

- The title is the file name.
- The date is when the file was last edited.
- The published note at the top level of `Story` is the front page.

The page appears within a minute or so.

## How it is built

Cron runs `build.sh` every minute. It asks Nextcloud which notes are published and builds only when something changed: a note edited, added, removed or renamed, or a tag set or cleared.

| Command | What it does |
|---|---|
| `./build.sh` | Build if something changed |
| `./build.sh force` | Build now |
| `./build.sh image` | Rebuild the Quartz image, then build. Run this after editing a file in this folder |

The log is `/var/log/story-build.log`, and the output of the last Quartz run is in `build.log`.

## The header

`SiteHeader.tsx` here, `templates/partials/header.html` and `../cloud/nav.js` are the same header three times. Change all three together.
