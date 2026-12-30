# iancheung.dev

My [personal site](https://iancheung.dev). The pages are built with [Zola](https://www.getzola.org) and served by a small Flask app, which also runs the few things that need a server: the wall, the Discord card on the home page and the message box under it.

## Run it

You need Zola and Python 3.

```
pip install -r requirements.txt
cp .env.example .env
make run
```

The site is then at http://localhost:8085. `make dev` does the same and rebuilds the pages whenever a file changes.

On the server it runs in Docker: `docker compose up -d --build`.

## Where things are

| Folder | What is in it |
|---|---|
| `content/` | The pages, in Markdown |
| `templates/` | The HTML around them |
| `static/` | CSS, JavaScript, fonts, images, and the four older versions of the site in `archive/` |
| `server/` | The Flask app |
| `story/` | How the [story pages](https://iancheung.dev/story/) are built from my Nextcloud notes |
| `cloud/` | What makes the [class page](https://cloud.iancheung.dev/s/class) on my Nextcloud look like the rest of the site |
| `scripts/` | Deploy and smoke test |

Colours, fonts and sizes are all in `static/css/tokens.css`. The header and the footer line exist three times, once each for the site, the story pages and the class page, so a change to one has to be made in all three.

## Deploying

A push to `main` deploys by itself: GitHub connects to the server and runs `scripts/deploy.sh`, which pulls, rebuilds the container, checks that the pages load and goes back to the previous build if they do not.

## Formatting

CSS and JavaScript are formatted with Prettier (`npx prettier --write .`), Python with black and isort through pre-commit.
