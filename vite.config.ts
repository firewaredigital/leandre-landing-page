import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Relative asset paths so the site works whether it is uploaded to the
  // domain root (public_html) or to any subfolder on the FTP server.
  base: './',
})
