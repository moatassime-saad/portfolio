# moatassime.com

Two static sites in one repository and one Docker image:

- **[saad.moatassime.com](https://saad.moatassime.com)**: the portfolio of Moatassime Saad, Tech Lead & Software Architect.
- **[moatassime.com](https://moatassime.com)**: the entry page, one card per person.

Built with Vite, React, TypeScript and Tailwind CSS v4. The portfolio is pre-rendered to static HTML at build time; the entry page is plain HTML and CSS with no script.

## Where things are

| Path | What it is |
| --- | --- |
| `src/content.ts` | Every word, link and media file of the portfolio, and the search engine texts (`seo`). Components contain no wording. |
| `src/components/` | One component per chapter of the portfolio. |
| `src/seo.ts` | Builds the head tags, `robots.txt` and the sitemap from `content.ts`. |
| `home/` | The entry page: `index.html`, `home.css` and its own `public/` folder. |
| `public/` | Files served as they are: media, icons, the link preview image, the 404 page. |
| `scripts/images.mjs` | Writes a small WebP copy of every picture in `public/media`. |
| `scripts/prerender.mjs` | Draws the portfolio into static HTML after the build. |
| `docker/` | Nginx inside the container, and the dev entrypoint. |
| `deploy/` | What runs on the server: its Nginx site file and the deploy script. |

## Run locally

```sh
npm install
npm run dev        # the portfolio, http://localhost:5173
npm run dev:home   # the entry page, http://localhost:5177
```

Or in Docker, with both servers and hot reload:

```sh
docker compose up
```

## Build

```sh
npm run build      # type check, build both sites, pre-render: dist/saad and dist/home
npm run preview    # serve dist/saad
```

To try the production image on your machine:

```sh
docker build --target production -t portfolio-local:test .
IMAGE_NAME=portfolio-local IMAGE_TAG=test docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d
# http://saad.localhost:8090 and http://home.localhost:8090
```

## Changing content

- **Text:** edit `src/content.ts`.
- **A picture or video:** put the file in `public/media` and set its `file` in the media list of `src/content.ts`. Until then the page shows a labelled placeholder.
- **The CV:** put the file at `public/cv.pdf`. The CV links appear by themselves once it is there.
- **The hero photo:** replace `public/media/Saad_Hero_Cutout.png`, keeping the name.
- **Search results and link previews:** edit `seo` in `src/content.ts`. The preview picture is `public/og.png` (1200 by 630).

## Deploy

Every push to `main` deploys (`.github/workflows/deploy.yml`):

1. GitHub Actions builds the image and pushes it to GitHub Container Registry.
2. It connects to the server over SSH, pulls the image and swaps the container (`deploy/remote-deploy.sh`).
3. The script installs `deploy/nginx/host.conf` into the server's Nginx, tests it before reloading, and checks that both sites answer.

The container listens on `127.0.0.1:8090`. The server's Nginx sends `saad.moatassime.com` and `moatassime.com` to it, and sends every name that has no site of its own to `https://moatassime.com/`. Cloudflare in front provides HTTPS.

Repository secrets: `SERVER_HOST`, `SERVER_USER`, `SSH_PRIVATE_KEY`, `SSH_KNOWN_HOSTS`.
