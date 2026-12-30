import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Same routing as vercel.json, for `npm run dev` and `npm run preview`.
// Note: this is the live API, so signing in locally works on the company's real data.
const API = 'https://mrj-chits-api.chit-master-api.workers.dev'
const APPS = 'https://chits-software.vercel.app'

const proxy = {
  '/api': { target: API, changeOrigin: true },
  '^/apps/((office|member|agent|join)\\.html|(online|acdoc)\\.js|fix/)': { target: APPS, changeOrigin: true }
}

// /login is the sign-in page in public/apps/login.html, /privacy is public/privacy.html
const useLogin = (server) => {
  server.middlewares.use((req, res, next) => {
    req.url = req.url.replace(/^\/login(?=\?|$)/, '/apps/login.html').replace(/^\/privacy(?=\?|$)/, '/privacy.html')
    next()
  })
}
const loginPage = { name: 'login-page', configureServer: useLogin, configurePreviewServer: useLogin }

export default defineConfig({
  plugins: [react(), loginPage],
  server: {
    port: 3000,
    open: true,
    proxy
  },
  preview: { proxy },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
})
