import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { autoStartBackend, backendProxy } from '../Backend/vite-backend.js'

export default defineConfig({
  base: '/admin/',
  plugins: [react(), tailwind(), autoStartBackend()],
  server: {
    host: true,
    port: Number(process.env.PORT || process.env.LOCAL_WEB_PORT || 5173),
    strictPort: false,
    proxy: backendProxy,
  },
  preview: {
    host: true,
    port: Number(process.env.PREVIEW_PORT || 4173),
    strictPort: false,
    proxy: backendProxy,
  },
})
