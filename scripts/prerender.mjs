// Last step of the build. Draws the portfolio into static HTML, so visitors
// and search engines get the whole page before any script runs, and writes
// the head tags, robots.txt and the sitemap. Everything it writes comes from
// src/content.ts, through src/entry-server.tsx.
import { readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'

const site = 'dist/saad'
const server = 'node_modules/.prerender'

// The same code as the page, built to run here instead of in a browser.
await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.tsx', outDir: server, emptyOutDir: true, copyPublicDir: false },
})
const { prerender } = await import(pathToFileURL(`${server}/entry-server.js`).href)

// The font every visitor needs for the first screen is fetched early.
const fonts = (await readdir(`${site}/assets`))
  .filter((name) => /^archivo-latin-wdth-normal-.+\.woff2$/.test(name))
  .map((name) => ({ href: `/assets/${name}`, as: 'font', type: 'font/woff2' }))

const page = prerender(fonts)

const shell = await readFile(`${site}/index.html`, 'utf8')
for (const mark of ['<!--seo-->', '<!--app-->']) {
  if (!shell.includes(mark)) throw new Error(`prerender: ${mark} is missing from index.html`)
}
// A function as the replacement, so a "$" in the text is never read as a pattern.
const html = shell.replace('<!--seo-->', () => page.head).replace('<!--app-->', () => page.app)

await writeFile(`${site}/index.html`, html)
await writeFile(`${site}/robots.txt`, page.robots)
await writeFile(`${site}/sitemap.xml`, page.sitemap)
await rm(server, { recursive: true, force: true })

console.log(`prerender: ${site}/index.html ${Math.round(html.length / 1024)} KB, robots.txt, sitemap.xml`)
