import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import type { Plugin } from 'vite'

/* The portfolio, saad.moatassime.com. The entry page of moatassime.com has
   its own config: vite.home.config.ts. */

const builtAt = new Date().toISOString()

/*
 * In development the head tags (title, description, link preview) are filled
 * on every page load. In a build, scripts/prerender.mjs fills them together
 * with the page itself. Both read the same src/seo.ts.
 */
function seoHeadInDev(): Plugin {
  return {
    name: 'seo-head-in-dev',
    apply: 'serve',
    transformIndexHtml: {
      order: 'pre',
      async handler(html, ctx) {
        if (!ctx.server) return html
        const { headTags } = await ctx.server.ssrLoadModule('/src/seo.ts')
        return html.replace('<!--seo-->', headTags(builtAt))
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seoHeadInDev()],
  define: {
    // The build date. Pre-rendered pages count years from it until the browser takes over.
    __BUILT_AT__: JSON.stringify(builtAt),
    // The CV link is drawn only while the file is there.
    __HAS_CV__: existsSync(fileURLToPath(new URL('./public/cv.pdf', import.meta.url))),
  },
  build: {
    outDir: 'dist/saad',
  },
})
