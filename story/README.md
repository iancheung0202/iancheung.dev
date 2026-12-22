# Story pages (iancheung.dev/story)

Notes are written in Nextcloud, in the `Story` folder. Quartz builds them into
`../data/story`, which the site serves at `/story/`.

- A note is published only when its front matter has `publish: true`.
- Cron runs `build.sh` every minute; it builds only when something in the folder changed.
- After editing a file in this folder, run `./build.sh image`.
- Log: `/var/log/story-build.log`; the last Quartz output is in `build.log`.
- The header here, in `templates/partials/header.html` and in `../cloud/nav.js` is the same header three times. Change all three together.
