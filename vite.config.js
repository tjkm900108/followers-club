import { defineConfig } from 'vite'

export default defineConfig({
  base: '/followers-club/',
  build: {
    cssMinify: 'esbuild',
  },
})
