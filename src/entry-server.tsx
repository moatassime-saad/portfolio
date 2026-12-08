import { renderToStaticMarkup } from 'react-dom/server'
import App from './App.tsx'
import { heroPhotoPreload } from './lib/images'
import { headTags, robotsTxt, sitemapXml } from './seo'

/*
 * React draws the page here, into plain HTML, and never reaches the browser.
 * Called by scripts/prerender.mjs when the site is built, and by the dev
 * server on every page load (vite.config.ts).
 * "early" holds tags for files the browser should fetch first (the font).
 */
export function prerender(early: string[] = []) {
  const photo = heroPhotoPreload()
  return {
    app: renderToStaticMarkup(<App />),
    head: headTags(__BUILT_AT__, [...early, ...(photo ? [photo] : [])]),
    robots: robotsTxt(),
    sitemap: sitemapXml(__BUILT_AT__),
  }
}
