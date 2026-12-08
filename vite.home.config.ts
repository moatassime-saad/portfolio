import { defineConfig } from 'vite'

/* The entry page of moatassime.com: one static page with two cards and no
   script. It is built on its own, into dist/home. */
export default defineConfig({
  root: 'home',
  cacheDir: '../node_modules/.vite-home',
  server: {
    port: 5177,
  },
  build: {
    outDir: '../dist/home',
    emptyOutDir: true,
  },
})
