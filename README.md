# moatassime.com

Two static sites in one repository and one Docker image:

- **[saad.moatassime.com](https://saad.moatassime.com)**: the portfolio of Moatassime Saad, Tech Lead & Software Architect.
- **[moatassime.com](https://moatassime.com)**: the entry page, one card per person.

Built with Vite, TypeScript and Tailwind CSS v4. React draws the portfolio into static HTML when the site is built and is never sent to the browser: each page is one HTML file with its styles inside. The entry page is plain HTML and CSS with no script.

## Where things are

| Path | What it is |
| --- | --- |
| `src/content.ts` | Every word, link and media file of the portfolio, and the search engine texts (`seo`). Components contain no wording. |
| `src/components/` | One component per chapter of the portfolio. |
| `src/seo.ts` | Builds the head tags, `robots.txt` and the sitemap from `content.ts`. |
| `home/` | The entry page: `index.html`, `home.css` and its own `public/` folder. |
| `public/` | Files served as they are: media, icons, the link preview image, the 404 page. |
| `scripts/images.mjs` | Writes small WebP copies of every picture in `public/media`. |
| `scripts/prerender.mjs` | Last build step: draws the portfolio into static HTML and puts each page's styles inside the page. |
| `Dockerfile`, `docker-compose.yml` | One container: Nginx with both sites inside. |
| `nginx/site.conf` | Nginx inside the container. |
| `nginx/host.conf` | The server's own Nginx, in front of the container. Set up once. |

## Run locally

```sh
npm install
npm run dev        # the portfolio, http://localhost:5173
npm run dev:home   # the entry page, http://localhost:5177
```

## Build

```sh
npm run build      # type check, build both sites, pre-render: dist/saad and dist/home
```

To see exactly what the server runs:

```sh
docker compose up --build -d
# http://localhost:3010 (the portfolio) and http://home.localhost:3010 (the entry page)
```

The local port comes from `PORTFOLIO_PORT=3010` in a `.env` file next to `docker-compose.yml` (not committed). Without it, the container uses 8090, which is what the server runs.

## Changing content

- **Text:** edit `src/content.ts`.
- **A picture or video:** put the file in `public/media` and set its `file` in the media list of `src/content.ts`. Until then the page shows a labelled placeholder. A video also takes a `poster` (the still shown before play) and can take `small`, a lighter copy that phones and slow connections play.
- **The CV:** put the file at `public/cv.pdf`. The CV links appear by themselves once it is there.
- **The hero photo:** replace `public/media/Saad_Hero_Cutout.png`, keeping the name.
- **Search results and link previews:** edit `seo` in `src/content.ts`. The preview picture is `public/og.png` (1200 by 630).

## Deploy

Every push to `main` deploys (`.github/workflows/deploy.yml`): GitHub Actions builds the image, sends it to the server over SSH and starts it with `docker compose up -d`. Nothing else runs on the server.

The container listens on `127.0.0.1:8090`. The server's Nginx (`nginx/host.conf`) sends `saad.moatassime.com` and `moatassime.com` to it, and sends every name that has no site of its own to `https://www.moatassime.com/` (Cloudflare needs a proxied wildcard record `*` pointing at the server for those names to arrive). Cloudflare in front provides HTTPS.

Repository secrets: `SERVER_HOST`, `SERVER_USER`, `SSH_PRIVATE_KEY`, `SSH_KNOWN_HOSTS`.
