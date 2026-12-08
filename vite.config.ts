import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'

/* The portfolio, saad.moatassime.com. The entry page of moatassime.com has
   its own config: vite.home.config.ts. */

/*
 * React draws the page into plain HTML and is never sent to the browser.
 * A build does it once (scripts/prerender.mjs). The dev server does the same
 * on every page load, so what you see while working is what the build ships,
 * and reloads the page when a component or the content changes.
 */
function drawPageInDev(): Plugin {
  return {
    name: 'draw-page-in-dev',
    apply: 'serve',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, ctx) {
        if (!ctx.server) return html
        const { prerender } = await ctx.server.ssrLoadModule('/src/entry-server.tsx')
        const page = prerender()
        return html.replace('<!--seo-->', () => page.head).replace('<!--app-->', () => page.app)
      },
    },
    handleHotUpdate({ file, server }) {
      if (!/\.tsx?$/.test(file)) return
      server.ws.send({ type: 'full-reload' })
      return []
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [tailwindcss(), drawPageInDev()],
  define: {
    // The build date: counts of years and the stamp on media addresses start from it.
    __BUILT_AT__: JSON.stringify(new Date().toISOString()),
    // The CV link is drawn only while the file is there.
    __HAS_CV__: existsSync(fileURLToPath(new URL('./public/cv.pdf', import.meta.url))),
  },
  build: {
    outDir: 'dist/saad',
    // The page loads one small script and no other chunk: nothing to preload.
    modulePreload: false,
  },
})
