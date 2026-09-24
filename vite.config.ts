import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const page = (file: string) => fileURLToPath(new URL(file, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Absolute asset paths: the site is served from the domain root on Vercel,
  // and 404.html is returned for arbitrary nested URLs, where relative
  // "./assets/..." paths would point to the wrong folder.
  base: '/',
  build: {
    rolldownOptions: {
      // Multi-page build: the landing page plus the static text pages.
      input: {
        main: page('./index.html'),
        privacy: page('./politica-de-privacidade.html'),
        terms: page('./termos-de-uso.html'),
        notFound: page('./404.html'),
      },
    },
  },
})
