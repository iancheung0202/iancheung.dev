# Class page

My class notes live in Nextcloud, and [cloud.iancheung.dev/s/class](https://cloud.iancheung.dev/s/class) is a public share of that folder. The files here make the share look like the rest of the site and hide everything I have not tagged `Public`.

| File | What it does |
|---|---|
| `base.css` | The styles |
| `fonts.css` | The fonts, embedded in the file because Nextcloud only loads fonts from itself |
| `nav.js` | The header, the three toggles, the footer line, the tab title, and the filter that lists only what is tagged `Public` |
| `deploy.sh` | Loads the three files above into Nextcloud |
| `tag-attachments.sh` | Gives the images in a `Public` note the same tag, so they show up too |

After editing any of the first three, run `./deploy.sh` on the server. The site's own deploy runs it as well.

`tag-attachments.sh` runs from cron every 5 minutes.

The filter in `nav.js` only keeps the list tidy. What keeps private files private is the access rule in Nextcloud, which refuses to open anything without the `Public` tag.
