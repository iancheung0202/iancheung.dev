# Class page (cloud.iancheung.dev/s/class)

The class notes are a Nextcloud public folder. These files make its public pages look like the rest of the site.

- `base.css`: the styles. `fonts.css`: the fonts, embedded because Nextcloud only allows fonts from itself.
- `nav.js`: the site header, the three buttons, the tab title, and hiding of files that are not tagged `Public`.
- `deploy.sh`: loads the three files into Nextcloud. Run it after editing any of them.
- `tag-attachments.sh`: cron runs it every 5 minutes so the images in a `Public` note are public too.
