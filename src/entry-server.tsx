import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.tsx'
import { hero } from './content'
import { webpOf } from './lib/images'
import { headTags, robotsTxt, sitemapXml } from './seo'
import type { Preload } from './seo'

/*
 * Used only while building: scripts/prerender.mjs calls this to draw the page
 * into static HTML, so visitors and search engines get the full page at once.
 */
export function prerender(fonts: Preload[]) {
  const photo = webpOf(hero.photo.src)
  const preload: Preload[] = [
    ...fonts,
    ...(photo ? [{ href: photo, as: 'image' as const, type: 'image/webp' }] : []),
  ]

  return {
    app: renderToString(
      <StrictMode>
        <App />
      </StrictMode>,
    ),
    head: headTags(__BUILT_AT__, preload),
    robots: robotsTxt(),
    sitemap: sitemapXml(__BUILT_AT__),
  }
}
