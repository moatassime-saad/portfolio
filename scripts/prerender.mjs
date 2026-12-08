// Last step of the build. Turns both sites into finished pages:
//   - draws the portfolio into static HTML with React (which is then never
//     sent to the browser) and writes its head tags, robots.txt and sitemap,
//     all from src/content.ts through src/entry-server.tsx;
//   - puts each page's styles and small script inside the page itself, so
//     the first screen needs one request instead of three;
//   - makes the browser fetch the text font early.
import { readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const fontTags = async (site) =>
  (await readdir(`${site}/assets`))
    .filter((name) => /^archivo-latin-wdth-normal-.+\.woff2$/.test(name))
    .map((name) => `<link rel="preload" href="/assets/${name}" as="font" type="font/woff2" crossorigin />`)

// Replaces the tag that loads a built file with the file's own text.
async function inline(site, html, tag, wrap) {
  const found = html.match(tag)
  if (!found) return html
  const text = (await readFile(site + found[1], 'utf8')).trim()
  if (/<\/(script|style)/i.test(text) || /^\s*import\s/m.test(text)) {
    throw new Error(`prerender: ${found[1]} cannot travel inside the page`)
  }
  await rm(site + found[1])
  // A function as the replacement, so a "$" in the text is never read as a pattern.
  return html.replace(found[0], () => wrap(text))
}

const inlineAll = async (site, html) => {
  html = await inline(site, html, /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/, (css) => `<style>${css}</style>`)
  html = await inline(site, html, /<script type="module"[^>]*src="(\/assets\/[^"]+\.js)"[^>]*><\/script>/, (js) => `<script type="module">${js}</script>`)
  return html
}

// ---------------------------------------------------------------- the portfolio
{
  const site = 'dist/saad'
  const server = 'node_modules/.prerender'

  // The same code as the dev server uses, built to run here.
  await build({
    logLevel: 'warn',
    build: { ssr: 'src/entry-server.tsx', outDir: server, emptyOutDir: true, copyPublicDir: false },
  })
  const { prerender } = await import(pathToFileURL(`${server}/entry-server.js`).href)
  const page = prerender(await fontTags(site))
  await rm(server, { recursive: true, force: true })

  let html = await readFile(`${site}/index.html`, 'utf8')
  for (const mark of ['<!--seo-->', '<!--app-->']) {
    if (!html.includes(mark)) throw new Error(`prerender: ${mark} is missing from index.html`)
  }
  html = html.replace('<!--seo-->', () => page.head).replace('<!--app-->', () => page.app)
  html = await inlineAll(site, html)

  await writeFile(`${site}/index.html`, html)
  await writeFile(`${site}/robots.txt`, page.robots)
  await writeFile(`${site}/sitemap.xml`, page.sitemap)
  console.log(`prerender: ${site}/index.html ${Math.round(html.length / 1024)} KB, robots.txt, sitemap.xml`)
}

// ---------------------------------------------------------------- the entry page
{
  const site = 'dist/home'
  const fonts = (await fontTags(site)).join('\n    ')
  let html = await readFile(`${site}/index.html`, 'utf8')
  html = html.replace('</title>', () => `</title>\n    ${fonts}`)
  html = await inlineAll(site, html)
  await writeFile(`${site}/index.html`, html)
  console.log(`prerender: ${site}/index.html ${Math.round(html.length / 1024)} KB`)
}
